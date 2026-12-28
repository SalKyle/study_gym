/* Study Gym: offline study app. Storage: IndexedDB on the device. Lessons: bundled Markdown files
 * (www/content) plus optional lessons written on demand through the user's own Anthropic API key. */
'use strict';
(async function () {
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = x => Math.round((x || 0) * 100);
const ymd = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const ym = (d = new Date()) => ymd(d).slice(0, 7);
const DAY = 864e5;
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 3500); }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------------- curriculum and lesson library ----------------
const CUR = await (await fetch('curriculum.json')).json();
const TRACKS = CUR.tracks, TRACK = {}, TOPICS = {};
for (const t of TRACKS) { TRACK[t.id] = t; t.ids = []; for (const u of t.units) for (const x of u.topics) { TOPICS[x.id] = { ...x, track: t.id, unit: u.name }; t.ids.push(x.id); } }
let LIB = {};
try { LIB = await (await fetch('content/index.json')).json(); } catch { LIB = {}; }
let PROJ = {};
try { PROJ = await (await fetch('content/projects/index.json')).json(); } catch {}
let QUEUE = [];
try { QUEUE = await (await fetch('content/queue.json')).json(); } catch {}
let RES = [];
try { RES = (await (await fetch('content/resources.json')).json()).resources || []; } catch {}
const RTYPE = { video: 'Video', book: 'Book', notes: 'Notes', problems: 'Problems', course: 'Course', channel: 'Channel', papers: 'Past papers' };
const RORDER = { book: 0, notes: 1, course: 2, problems: 3, papers: 4, video: 5, channel: 6 };
const resFor = id => { const T = TOPICS[id]; return RES.filter(r => (r.topics || []).includes(id) || r.units.includes(T.track + '|' + T.unit) || r.units.includes(T.track + '|*')).sort((a, b) => ((a.topics || []).includes(id) ? -1 : 0) - ((b.topics || []).includes(id) ? -1 : 0) || (a.units.includes(T.track + '|*') - b.units.includes(T.track + '|*')) || RORDER[a.type] - RORDER[b.type]); };
const isAV = r => ['video', 'channel', 'course'].includes(r.type);

// ---------------- storage (IndexedDB) ----------------
// Stores: kv (profile, due index), topics (one per topic), cards (one per topic, holding all its review items),
// months (one per month, holding daily logs), mocks (one per mock), gen (API-written lessons, last 3 versions).
const STORES = ['kv', 'topics', 'cards', 'months', 'mocks', 'gen', 'projects', 'notes'];
let idb = null;
try {
  idb = await new Promise((res, rej) => {
    const r = indexedDB.open('studygym', 3);
    r.onupgradeneeded = () => {
      const d = r.result, defs = [['kv'], ['topics', { keyPath: 'id' }], ['cards', { keyPath: 'topicId' }], ['months', { keyPath: 'ym' }], ['mocks', { keyPath: 'id' }], ['gen', { keyPath: 'id' }], ['projects', { keyPath: 'id' }], ['notes', { keyPath: 'id' }]];
      for (const [n, o] of defs) if (!d.objectStoreNames.contains(n)) d.createObjectStore(n, o);
    };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  navigator.storage?.persist?.().catch(() => {});
} catch { toast('Storage is unavailable: progress will not be kept after closing.'); }
const mem = Object.fromEntries(STORES.map(s => [s, new Map()]));
function req(store, mode, fn) {
  if (!idb) return Promise.resolve(fn(null));
  return new Promise((res, rej) => { const t = idb.transaction(store, mode); const r = fn(t.objectStore(store)); t.oncomplete = () => res(r && 'result' in r ? r.result : undefined); t.onerror = () => rej(t.error); });
}
const db = {
  get: (s, k) => idb ? req(s, 'readonly', st => st.get(k)) : Promise.resolve(mem[s].get(k)),
  all: s => idb ? req(s, 'readonly', st => st.getAll()) : Promise.resolve([...mem[s].values()]),
  put: (s, v, k) => idb ? req(s, 'readwrite', st => k !== undefined ? st.put(v, k) : st.put(v)) : Promise.resolve(mem[s].set(k ?? (v.id || v.topicId || v.ym), v)),
  del: (s, k) => idb ? req(s, 'readwrite', st => st.delete(k)) : Promise.resolve(mem[s].delete(k)),
  clear: s => idb ? req(s, 'readwrite', st => st.clear()) : Promise.resolve(mem[s].clear()),
  keysAll: s => idb ? req(s, 'readonly', st => st.getAllKeys()) : Promise.resolve([...mem[s].keys()]),
  count: s => idb ? req(s, 'readonly', st => st.count()) : Promise.resolve(mem[s].size)
};
const S = {
  profile: { sessionMins: 30, mistakes: [], apiKey: '', model: 'claude-sonnet-5-5', lastExport: 0, created: Date.now() },
  due: {}, topics: {}, month: null, cards: {}, lessons: {}, view: 'today', param: null, run: null, lastAct: 0, busy: false
};
const p = await db.get('kv', 'profile'); if (p) S.profile = { ...S.profile, ...p };
S.due = (await db.get('kv', 'due')) || {};
for (const t of await db.all('topics')) S.topics[t.id] = t;
S.month = (await db.get('months', ym())) || { ym: ym(), days: {} };
// aliases: renamed or merged topic ids keep their progress
for (const [oldId, newId] of Object.entries(CUR.aliases || {})) if (S.topics[oldId] && !S.topics[newId]) { S.topics[newId] = { ...S.topics[oldId], id: newId }; db.put('topics', S.topics[newId]); }
const saveProfile = () => db.put('kv', { ...S.profile }, 'profile');
const saveDue = () => db.put('kv', { ...S.due }, 'due');

// ---------------- rendering helpers ----------------
function md(s) {
  const math = [];
  s = String(s ?? '').replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, m => { math.push(m); return '@@M' + (math.length - 1) + '@@'; });
  let h = window.marked ? marked.parse(s, { gfm: true }) : '<p>' + esc(s) + '</p>';
  h = window.DOMPurify ? DOMPurify.sanitize(h, { FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select'], FORBID_ATTR: ['style'] }) : esc(h);
  return h.replace(/@@M(\d+)@@/g, (m, i) => esc(math[+i]));
}
const mdInline = s => md(s).replace(/^<p>|<\/p>\s*$/g, '');
function typeset(el = app) { if (window.renderMathInElement) try { renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }, { left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); } catch {}  fitMath(el); }
// long inline formulas become their own sideways-scrolling box instead of pushing the page wider than the screen
document.addEventListener('toggle', e => { if (e.target.open) fitMath(e.target); }, true);
function fitMath(el = app, again = true) {
  el.querySelectorAll('.katex:not(.katex-display .katex)').forEach(k => {
    const box = k.closest('p,li,td,th,div,button,summary,blockquote,figcaption'); if (!box || !box.clientWidth) return;
    const r = k.getBoundingClientRect(), br = box.getBoundingClientRect();
    if (r.width > box.clientWidth - 2) k.classList.add('kwide');
    else if (r.right > br.right + 1 && !k.dataset.brk) { k.dataset.brk = 1; const host = k.parentElement && !k.parentElement.className && k.parentElement.tagName === 'SPAN' ? k.parentElement : k; host.before('\u200b'); }
  });
  // KaTeX fonts can arrive after the first measurement and make formulas wider
  if (again && document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => fitMath(el, false));
}
let fitTimer; addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(() => fitMath(app, false), 200); });
const bar = x => `<div class="bar"><i style="width:${pct(x)}%"></i></div>`;
function dot(m, started) { const c = !started ? 'transparent' : m >= 0.8 ? 'var(--ok)' : m >= 0.5 ? 'var(--warn)' : 'var(--bad)'; return `<span class="dot" style="background:${c};border-color:${started ? c : 'var(--mute)'}"></span>`; }

// ---------------- lessons ----------------
async function getLesson(id) {
  if (S.lessons[id]) return S.lessons[id];
  let text = null, source = null;
  if (LIB[id]) { try { text = await (await fetch('content/' + id + '.md')).text(); source = 'library'; } catch {} }
  if (!text) { const g = await db.get('gen', id); if (g && g.versions.length) { text = g.versions[g.versions.length - 1].text; source = 'generated'; } }
  if (!text) return null;
  const { lesson } = LessonParser.parse(text);
  lesson.source = source; lesson.id = id;
  return (S.lessons[id] = lesson);
}
const hasLesson = id => !!LIB[id] || !!S.topics[id]?.gen;
const canGenerate = () => !!S.profile.apiKey;

// ---------------- learning model ----------------
const topicState = id => S.topics[id] || { id, mastery: 0, attempts: 0, correct: 0, lessonDone: false, last: 0 };
function tick() { const n = Date.now(), gap = n - S.lastAct; S.lastAct = n; return gap > 0 && gap < 5 * 60e3 ? gap / 60e3 : 0.5; }
async function loadCards(topicId) {
  if (!S.cards[topicId]) S.cards[topicId] = (await db.get('cards', topicId)) || { topicId, items: {} };
  return S.cards[topicId];
}
function refreshDue(topicId) {
  const items = Object.values(S.cards[topicId]?.items || {});
  const next = items.length ? Math.min(...items.map(i => i.due)) : null;
  if (next == null) delete S.due[topicId]; else S.due[topicId] = next;
  saveDue();
}
async function record(topicId, q, score) {
  const t = { ...topicState(topicId) };
  t.attempts++; t.correct += score; t.mastery = +(t.mastery + 0.3 * (score - t.mastery)).toFixed(3); t.last = Date.now();
  S.topics[topicId] = t; db.put('topics', t);
  if (S.month.ym !== ym()) S.month = (await db.get('months', ym())) || { ym: ym(), days: {} };
  const dk = ymd().slice(8), d = { minutes: 0, answered: 0, correct: 0, byTrack: {}, ...(S.month.days[dk] || {}) };
  const tr = TOPICS[topicId]?.track || 'other', bt = d.byTrack[tr] || { answered: 0, correct: 0 };
  d.byTrack = { ...d.byTrack, [tr]: { answered: bt.answered + 1, correct: bt.correct + score } };
  d.minutes = +(d.minutes + tick()).toFixed(1); d.answered++; d.correct += score;
  S.month.days[dk] = d;
  // answer log, kept for future personalisation: [time, topic, question, score, ms taken, mode, section, kind]
  (S.month.events ||= []).push([Date.now(), topicId, q.id, +score.toFixed(2), S.run?.qStart ? Date.now() - S.run.qStart : null, S.run?.mode || '', q.sec || 0, q.kind || '']);
  db.put('months', S.month);
  const c = await loadCards(topicId);
  const it = { ease: 2.3, interval: 0, reps: 0, lapses: 0, ...(c.items[q.id] || {}) };
  if (score >= 0.6) { it.reps++; it.interval = it.reps === 1 ? 1 : it.reps === 2 ? 3 : Math.round(it.interval * it.ease); it.ease = Math.min(3, it.ease + 0.1); }
  else { it.reps = 0; it.lapses++; it.interval = 0; it.ease = Math.max(1.3, it.ease - 0.2); }
  it.due = Date.now() + (it.interval ? it.interval * DAY : 10 * 60e3); it.last = Date.now();
  if (q.generated) it.q = q; // questions from the API are not in any lesson file, so keep them with the card
  c.items[q.id] = it;
  const gen = Object.entries(c.items).filter(([, v]) => v.q);
  if (gen.length > 100) for (const [k] of gen.sort((a, b) => a[1].last - b[1].last).slice(0, gen.length - 100)) delete c.items[k];
  db.put('cards', c); refreshDue(topicId);
}
function addMistake(topicId, note) {
  if (!note) return;
  S.profile.mistakes = [...S.profile.mistakes, { track: TOPICS[topicId]?.track, topic: TOPICS[topicId]?.name, note: String(note).slice(0, 160), at: Date.now() }].slice(-40);
  saveProfile();
}
async function dueItems(limit) {
  const topics = Object.entries(S.due).filter(([, t]) => t <= Date.now()).sort((a, b) => a[1] - b[1]).map(([id]) => id);
  const out = [];
  for (const tid of topics) {
    if (!TOPICS[tid]) continue;
    const c = await loadCards(tid), L = await getLesson(tid);
    for (const [qid, it] of Object.entries(c.items).filter(([, i]) => i.due <= Date.now()).sort((a, b) => a[1].due - b[1].due)) {
      const q = it.q || L?.questions.find(x => x.id === qid);
      if (q) out.push({ q, topicId: tid }); else { delete c.items[qid]; db.put('cards', c); refreshDue(tid); }
      if (out.length >= limit) return out;
    }
  }
  return out;
}
const dueCount = () => Object.values(S.due).filter(t => t <= Date.now()).length;
function trackMastery(tid) { const ids = TRACK[tid].ids; return ids.reduce((s, id) => s + topicState(id).mastery, 0) / ids.length; }
const trackStarted = tid => TRACK[tid].ids.filter(id => topicState(id).attempts || topicState(id).lessonDone).length;
const trackWritten = tid => TRACK[tid].ids.filter(id => LIB[id]).length;
async function monthsBack(n) { const out = {}; for (let i = 0; i < n; i++) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); const m = i === 0 ? S.month : await db.get('months', ym(d)); if (m) for (const [k, v] of Object.entries(m.days)) out[m.ym + '-' + k] = v; } return out; }
let RECENT = await monthsBack(2);
function recentByTrack(tid) { let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); n += RECENT[ymd(d)]?.byTrack?.[tid]?.answered || 0; } return n; }
function nextTopic(tid) {
  const ids = TRACK[tid].ids.filter(id => hasLesson(id) || canGenerate());
  if (!ids.length) return null;
  const inProg = ids.filter(id => { const t = topicState(id); return (t.attempts || t.lessonDone) && t.mastery < 0.75; }).sort((a, b) => topicState(a).mastery - topicState(b).mastery);
  return inProg[0] || ids.find(id => !topicState(id).attempts && !topicState(id).lessonDone) || ids.slice().sort((a, b) => topicState(a).mastery - topicState(b).mastery)[0];
}
const trackOrder = () => TRACKS.map(t => t.id).filter(t => nextTopic(t)).sort((a, b) => recentByTrack(a) - recentByTrack(b));
function streak() { let n = 0; const d = new Date(); if (!RECENT[ymd(d)]?.answered) d.setDate(d.getDate() - 1); while (RECENT[ymd(d)]?.answered) { n++; d.setDate(d.getDate() - 1); } return n; }

// ---------------- Claude API (optional, user's own key) ----------------
async function claude(prompt, maxTokens = 4000) {
  if (!S.profile.apiKey) throw new Error('Add your Anthropic API key in More to use this.');
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': S.profile.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: S.profile.model || 'claude-sonnet-5-5', max_tokens: maxTokens, messages: [{ role: 'user', content: prompt }] })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j?.error?.message || ('API error ' + r.status));
  if (j.stop_reason === 'max_tokens') throw new Error('The answer was cut off. Try again.');
  return (j.content || []).map(c => c.text || '').join('');
}
const json = t => JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
function learner(tid) {
  const rows = TRACK[tid].ids.map(id => [id, S.topics[id]]).filter(([, t]) => t && t.attempts);
  const weak = rows.filter(([, t]) => t.mastery < 0.6).map(([id]) => TOPICS[id].name).slice(0, 8).join('; ') || 'none yet';
  const mis = S.profile.mistakes.filter(m => m.track === tid).slice(-8).map(m => m.note).join('; ') || 'none yet';
  return `Learner: an ambitious UK student aiming for Cambridge Computer Science. Weak topics: ${weak}. Recent mistakes: ${mis}.`;
}

// ---------------- router ----------------
function show(view, param) { if (window.Listen) Listen.close(); S.view = view; S.param = param ?? null; if (view !== 'run') { S.run = null; clearInterval(S.timer); } render(); scrollTo(0, 0); }
const tabOf = v => ({ track: 'tracks', topic: 'tracks', projects: 'tracks', project: 'tracks', library: 'tracks', vnote: 'tracks', vnotes: 'tracks', run: S.run?.mode === 'mock' ? 'mock' : 'today' }[v] || v);
function render() {
  document.querySelectorAll('nav.tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.v === tabOf(S.view) ? 'page' : 'false'));
  ({ today: vToday, tracks: vTracks, track: vTrack, topic: vTopic, run: vRun, mock: vMock, progress: vProgress, settings: vSettings, projects: vProjects, project: vProject, library: vLibrary, vnote: vNote, vnotes: vNoteNew }[S.view] || vToday)();
  typeset();
  onScroll();
}
const readbar = document.getElementById('readbar');
$('#topdate') && ($('#topdate').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }));
function onScroll() {
  if (!readbar) return;
  if (S.view !== 'topic' && S.view !== 'project') { readbar.style.width = '0'; return; }
  const max = document.documentElement.scrollHeight - innerHeight;
  readbar.style.width = max > 0 ? Math.min(100, 100 * scrollY / max) + '%' : '0';
  const toc = document.querySelector('.toc'); if (!toc) return;
  let cur = null;
  for (const a of toc.querySelectorAll('[data-go]')) { const el = document.getElementById(a.dataset.go); if (el && el.getBoundingClientRect().top < 150) cur = a; }
  toc.querySelectorAll('a.on').forEach(x => x !== cur && x.classList.remove('on'));
  if (cur && !cur.classList.contains('on')) { cur.classList.add('on'); toc.scrollTo({ left: cur.offsetLeft - 20, behavior: 'smooth' }); }
}
let scrollQueued = false;
addEventListener('scroll', () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; onScroll(); }); } }, { passive: true });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (['today', 'tracks', 'mock', 'progress', 'settings'].includes(h)) show(h); });

// ---------------- Today ----------------
function vToday() {
  const mins = S.profile.sessionMins || 30, due = dueCount(), d = RECENT[ymd()] || {};
  const nReview = Math.round(mins * 0.35 / 1.5);
  const order = trackOrder(), focusT = order[0], focus = focusT ? nextTopic(focusT) : null;
  const nPractice = Math.max(4, Math.round(mins * 0.35 / 2));
  const needBackup = Object.keys(S.topics).length && Date.now() - (S.profile.lastExport || S.profile.created) > 30 * DAY;
  app.innerHTML = `
  <section class="hero" data-tc="${focusT || 'tmua'}"><div class="wrap">
    <p class="eyebrow sub">${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    <h1>Today's session</h1>
    <div class="seg" role="group" aria-label="Session length">${[15, 30, 45, 60].map(m => `<button data-mins="${m}" aria-pressed="${m === mins}">${m} min</button>`).join('')}</div>
    <ol class="plan">
      <li${due ? '' : ' class="none"'}><span>${due ? `Review questions from ${due} topic${due > 1 ? 's' : ''} that are due` : 'No reviews due yet. They appear after you practise.'}</span><b>${due ? Math.round(Math.min(due, nReview) * 1.5) + ' min' : ''}</b></li>
      ${focus ? `<li><span>Learn <strong>${esc(TOPICS[focus].name)}</strong> <span class="sub">(${esc(TRACK[focusT].short)})</span></span><b>${Math.round(mins * 0.3)} min</b></li>
      <li><span>Practise ${nPractice} questions on it</span><b>${Math.round(mins * 0.35)} min</b></li>` : '<li class="none"><span>No lessons available yet. New lessons arrive with each app update.</span><b></b></li>'}
    </ol>
    <button class="primary" id="start" ${focus || due ? '' : 'disabled'}>Start ${mins}-minute session</button>
    <div class="stats"><div class="stat"><b>${streak()}</b><span>day streak</span></div><div class="stat"><b>${Math.round(d.minutes || 0)}</b><span>minutes today</span></div><div class="stat"><b>${due}</b><span>topics to review</span></div></div>
  </div></section>
  <section class="sec"><div class="wrap">
    ${needBackup ? `<div class="banner">It has been over a month since your last backup. <a href="#settings">Back up now</a>: it takes ten seconds.</div>` : ''}
    <p class="eyebrow mute">Across your tracks</p>
    <h2>Next up</h2>
    <p class="mute small">The track you have practised least this week comes first, so no track falls behind.</p>
    <div class="grid2">${TRACKS.map(t => { const id = nextTopic(t.id); return `<button class="card trk next" data-tc="${t.id}" ${id ? `data-topic="${esc(id)}"` : `data-track="${t.id}"`}><span class="tag">${esc(t.short)}</span><strong>${id ? esc(TOPICS[id].name) : 'Lessons coming soon'}</strong><div class="small mute">${trackWritten(t.id)} of ${t.ids.length} lessons written</div><div style="margin-top:12px">${bar(trackMastery(t.id))}</div></button>`; }).join('')}</div>
  </div></section>`;
  app.querySelectorAll('[data-mins]').forEach(b => b.onclick = () => { S.profile.sessionMins = +b.dataset.mins; saveProfile(); render(); });
  app.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => show('topic', b.dataset.topic));
  app.querySelectorAll('[data-track]').forEach(b => b.onclick = () => show('track', b.dataset.track));
  $('#start').onclick = async () => {
    S.lastAct = Date.now();
    const then = () => { if (focus) { S.pendingPractice = nPractice; show('topic', focus); } else show('today'); };
    const items = due ? await dueItems(nReview) : [];
    items.length ? startRun(items, 'review', then) : then();
  };
}

// ---------------- Syllabus ----------------
function vTracks() {
  const written = Object.keys(LIB).length;
  app.innerHTML = `<section class="sec"><div class="wrap"><p class="eyebrow mute">${TRACKS.length} tracks · ${Object.keys(TOPICS).length} topics</p><h1>Syllabus</h1><p class="mute">${written} full lessons in the library so far; new ones arrive with each update.</p>
  <div class="grid2" style="margin-bottom:12px">
  <button class="trk ink wide" id="toproj"><div><h3>Projects</h3><p class="small mute" style="margin:0">${Object.keys(PROJ).length} projects: mini projects for each topic, and major ones for your GitHub, critiqued against a rubric.</p></div><span class="go" aria-hidden="true">→</span></button>
  <button class="trk card wide" id="tolib"><div><h3>Free resources library</h3><p class="small mute" style="margin:0">${RES.length} free courses, books, notes and past papers, with the fastest way through each. Turn any video into notes by pasting its transcript.</p></div><span class="go" aria-hidden="true">→</span></button>
  </div>
  <div class="grid2">${TRACKS.map(t => `<button class="trk block" data-tc="${t.id}" data-track="${t.id}"><p class="eyebrow">${esc(t.short)}</p><h3>${esc(t.name)}</h3><p class="small mute" style="margin:0 0 14px">${trackWritten(t.id)} of ${t.ids.length} lessons · ${trackStarted(t.id)} started · ${pct(trackMastery(t.id))}% mastery</p>${bar(trackMastery(t.id))}</button>`).join('')}</div></div></section>`;
  app.querySelectorAll('[data-track]').forEach(b => b.onclick = () => show('track', b.dataset.track));
  $('#toproj').onclick = () => show('projects');
  $('#tolib').onclick = () => show('library');
}
function vTrack() {
  const t = TRACK[S.param];
  app.innerHTML = `<section class="hero" data-tc="${t.id}"><div class="wrap"><button class="back" id="bk">← Syllabus</button><p class="eyebrow sub">${trackWritten(t.id)} of ${t.ids.length} lessons written · ${pct(trackMastery(t.id))}% mastery</p><h1>${esc(t.name)}</h1><p style="margin:0;max-width:62ch">${esc(t.blurb)}</p></div></section>
  <section class="sec"><div class="wrap">
  <details class="card small"><summary>Official papers and sources</summary><ul>${t.links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('')}</ul></details>
  ${t.units.map(u => `<div class="unit">${esc(u.name)}</div>${u.topics.map(x => { const s = topicState(x.id); return `<button class="topic" data-topic="${esc(x.id)}">${dot(s.mastery, s.attempts || s.lessonDone)}<span style="flex:1">${esc(x.name)}</span>${x.as ? '<span class="badge">AS</span>' : ''}${LIB[x.id] ? '<span class="badge on">Lesson</span>' : `<span class="badge">${s.gen ? 'AI lesson' : 'Coming'}</span>`}<span class="mute small">${s.attempts ? pct(s.mastery) + '%' : ''}</span></button>`; }).join('')}`).join('')}
  </div></section>`;
  $('#bk').onclick = () => show('tracks');
  app.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => show('topic', b.dataset.topic));
}

// ---------------- Topic and lesson ----------------
async function vTopic() {
  const id = S.param, T = TOPICS[id], tr = TRACK[T.track], st = topicState(id);
  app.innerHTML = `<section class="hero" data-tc="${T.track}"><div class="wrap"><button class="back" id="bk">← ${esc(tr.name)}</button>
  <p class="eyebrow sub">${esc(T.unit)}${T.as ? ' · AS' : ''}</p><h1>${esc(T.name)}</h1>
  <p class="small" style="margin:0">${st.attempts ? `Mastery ${pct(st.mastery)}% · ${st.attempts} answered` : 'Not started'}</p></div></section>
  <section class="sec" data-tc="${T.track}" style="padding-top:8px"><div class="wrap"><div id="lesson"><p class="mute">Opening lesson…</p></div></div></section>`;
  $('#bk').onclick = () => show('track', T.track);
  S.lastAct = Date.now();
  const L = await getLesson(id);
  if (S.view !== 'topic' || S.param !== id) return;
  L ? drawLesson(id, L) : drawNoLesson(id);
  typeset();
}
function drawNoLesson(id) {
  const pos = QUEUE.indexOf(id);
  $('#lesson').innerHTML = `<div class="card"><p>The full library lesson for this topic has not been written yet${pos >= 0 ? ` (it is number ${pos + 1} in the writing queue)` : ''}. It will arrive in an app update.</p>
  ${canGenerate() ? `<p>You can have Claude write one now with your API key. It is saved on this device.</p><button class="primary" id="gen">Write a lesson now</button><p class="small mute" id="genst"></p>` : `<p class="small mute">Or add your Anthropic API key in More to have lessons written on demand.</p>`}
  <p class="small">Meanwhile, official sources: ${TRACK[TOPICS[id].track].links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(' · ')}</p></div>${resCard(id)}`;
  if ($('#gen')) $('#gen').onclick = () => generateLesson(id);
  wireRes(id);
}
const FORMAT_SPEC = `Write the lesson as a Markdown file in exactly this format:
---
id: <topic id>
title: <title>
version: 1
updated: <YYYY-MM-DD>
minutes: <study minutes>
---
# Objectives
- bullet list
# Prerequisites
- bullet list
# <Teaching section heading>   (many teaching sections, each a level-1 heading, free Markdown)
# Worked examples
::: example d1 | Short title
Question text
--- solution
Full solution
:::
(4 or more examples, rising difficulty d1 to d3)
::: stretch | Title
Problem
--- solution
Solution
:::
# Common mistakes
- bullets
# Exam technique
- bullets
# Board notes
- bullets on where exam boards differ, if relevant
# Summary
- bullets
# Retrieval
Q: short recall question
A: answer
(8 or more)
# Questions
::: q mcq d2 id=q01
Prompt
- [ ] wrong option
- [x] the one correct option
- [ ] wrong option
--- explanation
Full reasoning
:::
::: q numeric d1 id=q02 answer=0.5 tol=0.001
Prompt (say the form of answer wanted)
--- explanation
...
:::
::: q written d3 id=q03 marks=4
Prompt
--- markscheme
- M1 first mark point
- A1 second mark point
--- model
Model answer
--- explanation
...
:::
(15 or more questions with at least 3 written)
Use LaTeX in $...$ and $$...$$ for all mathematics and fenced code blocks for code. British English.`;
async function generateLesson(id) {
  if (S.busy) return; S.busy = true;
  const T = TOPICS[id], tr = TRACK[T.track], st = $('#genst'); $('#gen').disabled = true;
  st.textContent = 'Writing a full lesson. This can take two or three minutes…';
  const prompt = `You are the finest teacher in England, preparing a gifted student for a top university. Write a complete textbook-chapter lesson on ONE topic, with no gaps: motivation and intuition, precise definitions, full derivations and proofs, multiple explanations of the hardest idea, many graded worked examples, exam mark-scheme conventions, common errors, and stretch material. Aim for 6,000 words of teaching.
Track: ${tr.name}. ${tr.blurb}
Unit: ${T.unit}. Topic: ${T.name}. Topic id: ${id}
Exam style: ${tr.style}
${learner(T.track)}
Write original questions in the style of the real exam; never copy past papers.
${FORMAT_SPEC}
Reply with the Markdown file only.`;
  try {
    const text = (await claude(prompt, 32000)).replace(/^```(?:markdown)?\n|\n```\s*$/g, '');
    const { lesson, errors } = LessonParser.parse(text);
    if (!lesson.sections.length) throw new Error('The lesson came back in the wrong format. Try again.');
    if (errors.length) console.warn(errors);
    const g = (await db.get('gen', id)) || { id, versions: [] };
    g.versions = [...g.versions, { text, at: Date.now() }].slice(-3); await db.put('gen', g);
    const t = { ...topicState(id), gen: true }; S.topics[id] = t; db.put('topics', t);
    delete S.lessons[id];
    if (S.view === 'topic' && S.param === id) render();
  } catch (e) { st.textContent = e.message; $('#gen').disabled = false; }
  S.busy = false;
}
function drawLesson(id, L) {
  const list = (h, a, anchor) => a && a.length ? `<h2 id="${anchor}">${h}</h2><ul>${a.map(x => `<li>${mdInline(x)}</li>`).join('')}</ul>` : '';
  const n = S.pendingPractice || 10; S.pendingPractice = 0;
  const parts = [...L.sections.map((s, i) => ['s' + i, s.heading]), L.workedExamples.length && ['we', 'Worked examples'], L.mistakes.length && ['mi', 'Mistakes'], L.examTechnique.length && ['ex', 'Exam technique'], L.retrieval.length && ['re', 'Recall'], ['pr', 'Practise']].filter(Boolean);
  if (!topicState(id).lessonDone) { const t = { ...topicState(id), lessonDone: true }; S.topics[id] = t; db.put('topics', t); }
  $('#lesson').innerHTML = `
    <div class="lmeta"><p class="small mute" style="margin:0">${L.source === 'generated' ? 'Written for you by Claude through your API key.' : 'Library lesson'} · about ${L.minutes || Math.round(L.words / 150)} minutes to read, ${Math.round(L.words / 150 * 1.1)} to listen · ${L.words.toLocaleString()} words${L.updated ? ' · updated ' + esc(L.updated) : ''}</p>
    ${window.Listen && Listen.available() ? `<button class="primary listen-btn" id="listen"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v6H5a1 1 0 0 1-1-1zm16 0h-3v6h2a1 1 0 0 0 1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>${localStorage.getItem('sg-listen-' + id) > 0 ? 'Carry on listening' : 'Listen'}</button>` : ''}</div>
    <nav class="toc" aria-label="Lesson sections">${parts.map(([a, h]) => `<a href="javascript:void 0" data-go="${a}">${esc(h)}</a>`).join('')}</nav>
    <div class="lesson">
    ${list('By the end you will', L.objectives, 'ob')}${list('You should already know', L.prerequisites, 'pq')}
    ${L.sections.map((s, i) => `<h2 id="s${i}">${esc(s.heading)}</h2>${withViz(md(s.body))}`).join('')}
    ${L.workedExamples.length ? `<h2 id="we">Worked examples</h2>${L.workedExamples.map((w, i) => `<div class="we"><strong>Example ${i + 1}${w.title ? ': ' + esc(w.title) : ''}</strong> <span class="badge">${'●'.repeat(w.difficulty)}${'○'.repeat(3 - w.difficulty)}</span>${md(w.question)}<details><summary>Try it first, then show the solution</summary>${md(w.solution)}</details></div>`).join('')}` : ''}
    ${L.stretch.length ? `<h2>Stretch</h2>${L.stretch.map(w => `<div class="we"><strong>${esc(w.title || 'Stretch problem')}</strong>${md(w.question)}<details><summary>Show the solution</summary>${md(w.solution)}</details></div>`).join('')}` : ''}
    ${list('Common mistakes', L.mistakes, 'mi')}${list('Exam technique', L.examTechnique, 'ex')}${list('Where exam boards differ', L.boardNotes, 'bn')}${list('Connections', L.connections, 'cn')}${list('Summary', L.summary, 'su')}
    ${L.retrieval.length ? `<h2 id="re">Recall check</h2><p class="small mute">Say the answer out loud before revealing it.</p><div class="flash">${L.retrieval.map(r => `<details class="card"><summary>${mdInline(r.q)}</summary>${md(r.a)}</details>`).join('')}</div>` : ''}
    ${list('Sources and further reading', L.sources, 'so')}
    </div>
    ${(() => { const ps = Object.entries(PROJ).filter(([, p]) => p.topics.includes(id)); return ps.length ? `<div class="card" style="margin-top:20px"><h2>Apply it</h2><p class="small mute">Projects that use this topic.</p>${ps.map(([pid, p]) => `<button class="topic" data-proj="${esc(pid)}"><span class="badge">${p.kind}</span><span style="flex:1">${esc(p.title)}</span><span class="small mute">${p.hours} h</span></button>`).join('')}</div>` : ''; })()}
    ${resCard(id)}
    <div class="card" id="pr" style="margin-top:20px"><h2>Practise</h2><p class="small mute">${L.questions.length} questions in this lesson. The whole-lesson check asks at least one question on every section, plus the fine details that usually slip from memory, and shows which sections need another read.</p><div class="row"><button class="primary" id="prac" ${L.questions.length ? '' : 'disabled'}>Practise ${Math.min(n, L.questions.length)} questions</button><button id="chk" ${L.questions.length ? '' : 'disabled'}>Whole-lesson check</button>${canGenerate() ? '<button id="more">New questions at my level</button>' : ''}</div><p class="small mute" id="morest"></p></div>
    ${canGenerate() ? `<div class="card" style="margin-top:12px"><h2>Ask your tutor</h2><textarea id="tq" rows="3" placeholder="What are you stuck on?"></textarea><div class="row" style="margin-top:8px"><button id="ta">Ask</button></div><div id="tans" class="lesson"></div></div>` : ''}
    ${L.source === 'generated' && canGenerate() ? '<div class="row" style="margin-top:16px"><button id="regen">Rewrite this lesson</button></div><p class="small mute" id="genst"></p>' : ''}`;
  app.querySelectorAll('[data-proj]').forEach(b => b.onclick = () => show('project', b.dataset.proj));
  app.querySelectorAll('[data-go]').forEach(a => a.onclick = () => document.getElementById(a.dataset.go)?.scrollIntoView({ behavior: 'smooth' }));
  if (window.Viz) app.querySelectorAll('figure[data-viz]').forEach(f => { const v = L.visuals[+f.dataset.viz]; if (v) Viz.mount(f, v, md); });
  wireRes(id);
  if ($('#listen')) $('#listen').onclick = () => Listen.open(id, app.querySelector('.lesson'));
  $('#prac').onclick = async () => { await loadCards(id); startRun(spread(L, n, S.cards[id]?.items || {}).map(q => ({ q, topicId: id })), 'practice', () => show('topic', id)); };
  $('#chk').onclick = async () => { await loadCards(id); startRun(lessonCheck(L, S.cards[id]?.items || {}).map(q => ({ q, topicId: id })), 'check', null, { lesson: L, topic: id }); };
  if ($('#more')) $('#more').onclick = () => moreQuestions(id);
  if ($('#ta')) $('#ta').onclick = () => tutor(id, L);
  if ($('#regen')) $('#regen').onclick = () => { $('#lesson').insertAdjacentHTML('beforeend', '<button id="gen" hidden></button>'); generateLesson(id); };
}
async function moreQuestions(id) {
  if (S.busy) return; S.busy = true;
  const T = TOPICS[id], tr = TRACK[T.track], m = topicState(id).mastery, st = $('#morest');
  st.textContent = 'Writing questions…';
  const level = m < 0.5 ? 'fundamentals: mostly difficulty 1 and 2' : m < 0.8 ? 'exam standard: mostly difficulty 2, one 3' : 'stretch: mostly difficulty 3';
  const prompt = `Write 6 new original practice questions on "${T.name}" (${T.unit}, ${tr.name}). Exam style: ${tr.style}. Mastery ${pct(m)}%, so pitch at ${level}. ${learner(T.track)}
Reply with JSON only: {"questions":[...]} where each item is one of
{"type":"mcq","difficulty":2,"prompt":"...","options":["..."],"answer":<0-based index>,"explanation":"..."}
{"type":"numeric","difficulty":1,"prompt":"...","answer":<number>,"tolerance":<number>,"explanation":"..."}
{"type":"written","difficulty":3,"marks":4,"prompt":"...","markScheme":["M1 ..."],"modelAnswer":"...","explanation":"..."}
Use LaTeX in $...$, escaping backslashes for JSON. British English.`;
  try {
    const r = json(await claude(prompt, 8000)), stamp = Date.now().toString(36);
    const qs = (r.questions || []).filter(q => q && q.prompt && ['mcq', 'numeric', 'written'].includes(q.type)).map((q, i) => ({ ...q, id: 'g-' + stamp + i, generated: true }));
    S.busy = false; await loadCards(id);
    startRun(qs.map(q => ({ q, topicId: id })), 'practice', () => show('topic', id));
  } catch (e) { st.textContent = e.message; S.busy = false; }
}
async function tutor(id, L) {
  const q = $('#tq').value.trim(), out = $('#tans'); if (!q) return;
  out.innerHTML = '<p class="mute">Thinking…</p>';
  const prompt = `You are a patient Socratic tutor in the style of a Cambridge supervision. Topic: ${TOPICS[id].name}. The lesson covers: ${L.sections.map(s => s.heading).join('; ')}.
Student's question: """${q}"""
Start with a hint or question that moves them forward, then explain clearly. Give a full solution only if they ask for it. At most 250 words, British English, LaTeX in $...$.`;
  try { out.innerHTML = md(await claude(prompt, 1500)); typeset(out); tick(); } catch (e) { out.innerHTML = `<p>${esc(e.message)}</p>`; }
}

// questions spread across the lesson's sections, unseen first, easy to hard
function spread(L, n, seen) {
  const bySec = {};
  for (const q of shuffle(L.questions).sort((a, b) => (seen[a.id] ? 1 : 0) - (seen[b.id] ? 1 : 0))) (bySec[q.sec || 0] ||= []).push(q);
  const out = [], lists = shuffle(Object.values(bySec));
  while (out.length < n && lists.some(l => l.length)) for (const l of lists) if (l.length && out.length < n) out.push(l.shift());
  return out.sort((a, b) => (a.difficulty || 1) - (b.difficulty || 1));
}
// one question per section (detail questions preferred), then every other detail question
function lessonCheck(L, seen) {
  const out = [], used = new Set();
  for (let sec = 1; sec <= L.sections.length; sec++) {
    const qs = shuffle(L.questions.filter(q => q.sec === sec)).sort((a, b) => (b.kind === 'detail') - (a.kind === 'detail') || (seen[a.id] ? 1 : 0) - (seen[b.id] ? 1 : 0));
    if (qs[0]) { out.push(qs[0]); used.add(qs[0].id); }
  }
  for (const q of shuffle(L.questions.filter(q => q.kind === 'detail' && !used.has(q.id)))) if (out.length < 20) out.push(q);
  if (!out.length) return spread(L, 12, seen);
  return out.sort((a, b) => (a.sec || 0) - (b.sec || 0));
}

// ---------------- question runner ----------------
function startRun(items, mode, onDone, opts = {}) {
  if (!items.length) { toast('No questions to show.'); onDone && onDone(); return; }
  S.run = { items, i: 0, mode, onDone, answers: [], results: [], start: Date.now(), ...opts };
  S.view = 'run'; render(); scrollTo(0, 0);
  if (mode === 'mock') { clearInterval(S.timer); S.timer = setInterval(timerTick, 1000); }
}
function timerTick() {
  const r = S.run; if (!r || r.mode !== 'mock') return clearInterval(S.timer);
  const left = r.minutes * 60e3 - (Date.now() - r.start), el = $('#timer');
  if (left <= 0) { clearInterval(S.timer); finishMock(); return; }
  if (el) el.textContent = Math.floor(left / 60e3) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0');
}
const diff = q => `${'●'.repeat(q.difficulty || 1)}${'○'.repeat(3 - (q.difficulty || 1))}`;
function vRun() {
  const r = S.run; if (!r) return show('today');
  const { q, topicId } = r.items[r.i];
  const label = { practice: 'Practice', review: 'Review', mock: 'Mock exam', check: 'Whole-lesson check' }[r.mode];
  r.qStart = Date.now();
  app.innerHTML = `<section class="sec"><div class="wrap">
    <div class="row" style="justify-content:space-between"><span class="mute small">${label} · ${r.i + 1} of ${r.items.length} · ${esc(TOPICS[topicId]?.name || '')}</span>${r.mode === 'mock' ? '<span class="timer" id="timer"></span>' : '<button class="back" id="quit">End</button>'}</div>
    <div style="margin:6px 0 14px">${bar(r.i / r.items.length)}</div>
    <div class="q">${md(q.prompt)}</div>
    <p class="small mute">${q.type === 'written' ? q.marks + ' mark' + (q.marks === 1 ? '' : 's') + ' · ' : ''}Difficulty ${diff(q)}</p>
    <div id="ans">${q.type === 'mcq' ? `<div class="opts">${q.options.map((o, i) => `<button data-o="${i}">${mdInline(o)}</button>`).join('')}</div>`
      : q.type === 'numeric' ? `<label for="num">Your answer</label><input id="num" inputmode="decimal" autocomplete="off"><div class="row" style="margin-top:10px"><button class="primary" id="sub">Check</button></div>`
      : `<label for="wr">Your answer, set out as in the exam (or work on paper and type the key steps)</label><textarea id="wr" rows="7"></textarea><div class="row" style="margin-top:10px"><button class="primary" id="sub">${r.mode === 'mock' ? 'Save answer' : 'Check against the mark scheme'}</button></div>`}</div>
    <div id="fb"></div>
    ${r.mode === 'mock' ? `<div class="row" style="margin-top:16px">${r.i ? '<button id="prev">Previous</button>' : ''}<button id="skip">${r.i < r.items.length - 1 ? 'Next' : 'Finish'}</button><button id="fin">Finish and mark</button></div>` : ''}
  </div></section>`;
  if (r.mode === 'mock') {
    timerTick();
    const a = r.answers[r.i];
    if (a != null) { if (q.type === 'mcq') app.querySelector(`[data-o="${a}"]`)?.classList.add('sel'); else if ($('#num')) $('#num').value = a; else if ($('#wr')) $('#wr').value = a; }
    $('#skip').onclick = () => { capture(); r.i < r.items.length - 1 ? (r.i++, render()) : finishMock(); };
    if ($('#prev')) $('#prev').onclick = () => { capture(); r.i--; render(); };
    $('#fin').onclick = () => { capture(); finishMock(); };
    app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { r.answers[r.i] = +b.dataset.o; app.querySelectorAll('[data-o]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
    if ($('#sub')) $('#sub').onclick = () => { capture(); toast('Answer saved'); };
    return;
  }
  $('#quit').onclick = () => endRun();
  app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => answer(+b.dataset.o));
  if ($('#sub')) $('#sub').onclick = () => answer(q.type === 'numeric' ? $('#num').value : $('#wr').value);
  if ($('#num')) $('#num').onkeydown = e => { if (e.key === 'Enter') answer($('#num').value); };
}
function capture() { const r = S.run, q = r.items[r.i].q; if (q.type === 'numeric') r.answers[r.i] = $('#num').value; if (q.type === 'written') r.answers[r.i] = $('#wr').value; }
function toNum(s) { s = String(s ?? '').trim().replace(/\s|,/g, ''); const m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/); return m ? m[1] / m[2] : parseFloat(s); }
function autoMark(q, a) {
  if (q.type === 'mcq') return a === q.answer ? 1 : 0;
  if (q.type === 'numeric') { const x = toNum(a), ans = +q.answer, tol = q.tolerance != null && isFinite(q.tolerance) ? +q.tolerance : Math.max(1e-9, Math.abs(ans) * 1e-3); return isFinite(x) && Math.abs(x - ans) <= tol + 1e-12 ? 1 : 0; }
  return null;
}
async function claudeMark(q, a, topicId) {
  const r = json(await claude(`You are a strict but fair examiner for ${TRACK[TOPICS[topicId].track].name}. Mark against the mark scheme, giving method marks where earned.
Question (${q.marks} marks): ${q.prompt}
Mark scheme: ${q.markScheme.join(' | ')}
Model answer: ${q.modelAnswer || ''}
Student answer: """${a}"""
Reply with JSON only: {"marksAwarded":<int>,"feedback":"2 to 4 sentences, British English, LaTeX in $...$ with backslashes escaped","mistake":"short phrase naming the misconception, or empty"}`, 1500));
  return { score: Math.max(0, Math.min(1, (+r.marksAwarded || 0) / q.marks)), marks: `${r.marksAwarded}/${q.marks}`, feedback: r.feedback || '', mistake: r.mistake || '' };
}
function selfMarkUI(q, a, done) {
  $('#fb').innerHTML = `<div class="fb"><strong>Mark your own answer</strong><p class="small mute">Tick each mark point your answer earns, as an examiner would. Be strict: a point counts only if it is clearly there.</p>
    <div class="ms">${q.markScheme.map((m, i) => `<label><input type="checkbox" data-m="${i}"><span>${mdInline(m)}</span></label>`).join('')}</div>
    ${q.modelAnswer ? `<details><summary>Model answer</summary>${md(q.modelAnswer)}</details>` : ''}
    <div class="row" style="margin-top:10px"><button class="primary" id="msok">Record my marks</button>${canGenerate() ? '<button id="msai">Mark it with Claude instead</button>' : ''}</div></div>`;
  typeset($('#fb'));
  $('#msok').onclick = () => { const got = app.querySelectorAll('[data-m]:checked').length; const marks = Math.round(got / q.markScheme.length * q.marks); done({ score: marks / q.marks, marks: `${marks}/${q.marks}` }); };
  if ($('#msai')) $('#msai').onclick = async () => { $('#msai').disabled = true; $('#msai').textContent = 'Marking…'; try { done(await claudeMark(q, a, S.run.items[S.run.i].topicId)); } catch (e) { toast(e.message); $('#msai').disabled = false; } };
}
function answer(a) {
  const r = S.run, { q, topicId } = r.items[r.i];
  if (r.locked) return; r.locked = true;
  const finish = async (score, res = {}) => {
    await record(topicId, q, score);
    if (score < 0.6) addMistake(topicId, res.mistake || ('Missed: ' + String(q.prompt).replace(/\$/g, '').slice(0, 90)));
    r.results.push(score); (r.log ||= []).push({ q, score });
    if (q.type === 'mcq') app.querySelectorAll('[data-o]').forEach(b => { b.disabled = true; const i = +b.dataset.o; if (i === q.answer) b.classList.add('ok'); else if (i === a) b.classList.add('no'); });
    else app.querySelectorAll('#ans input,#ans textarea,#ans button').forEach(x => x.disabled = true);
    const good = score >= 0.6;
    $('#fb').innerHTML = `<div class="fb ${good ? 'ok' : 'no'}"><strong>${q.type === 'written' ? 'Marks: ' + esc(res.marks) : good ? 'Correct' : 'Not quite'}</strong>
      ${q.type === 'numeric' && !good ? `<p>The answer is ${esc(q.answer)}.</p>` : ''}${res.feedback ? md(res.feedback) : ''}
      <details ${good ? '' : 'open'}><summary>Full explanation</summary>${md(q.explanation)}${q.modelAnswer && q.type !== 'written' ? md(q.modelAnswer) : ''}</details></div>
      <button class="primary" id="nx">${r.i < r.items.length - 1 ? 'Next question' : 'Finish'}</button>`;
    typeset($('#fb')); typeset($('#ans'));
    $('#nx').onclick = () => { r.locked = false; if (r.i < r.items.length - 1) { r.i++; render(); scrollTo(0, 0); } else endRun(); };
  };
  const s = autoMark(q, a);
  if (s !== null) return finish(s);
  if (!String(a).trim()) { r.locked = false; toast('Write your answer first (or your key steps).'); return; }
  app.querySelectorAll('#ans textarea,#ans button').forEach(x => x.disabled = true);
  selfMarkUI(q, a, res => finish(res.score, res));
}
function endRun() {
  const r = S.run; if (!r) return;
  if (r.mode === 'check' && r.log?.length) return checkResults(r);
  const n = r.results.length, sc = r.results.reduce((a, b) => a + b, 0);
  if (n) toast(`${Math.round(sc * 10) / 10} of ${n} correct`);
  S.run = null; RECENT[ymd()] = S.month.days[ymd().slice(8)] || RECENT[ymd()];
  r.onDone ? r.onDone() : show('today');
}

function checkResults(r) {
  const L = r.lesson, id = r.topic, bySec = {};
  for (const { q, score } of r.log) { const k = q.sec || 0; (bySec[k] ||= []).push(score); }
  const rows = L.sections.map((sec, i) => ({ i, h: sec.heading, s: bySec[i + 1] })).filter(x => x.s);
  const weak = rows.filter(x => x.s.reduce((a, b) => a + b, 0) / x.s.length < 0.6);
  const det = r.log.filter(x => x.q.kind === 'detail'), detScore = det.length ? det.reduce((a, x) => a + x.score, 0) / det.length : null;
  const total = r.log.reduce((a, x) => a + x.score, 0) / r.log.length;
  S.run = null; RECENT[ymd()] = S.month.days[ymd().slice(8)] || RECENT[ymd()];
  app.innerHTML = `<section class="sec"><div class="wrap"><button class="back" id="bk">← Back to the lesson</button><h1>${pct(total)}% on the whole lesson</h1>
  <p class="mute">${r.log.length} questions across ${rows.length} sections${detScore != null ? ` · fine details: ${pct(detScore)}%` : ''}.</p>
  ${weak.length ? `<div class="banner"><strong>Read these sections again, then retake the check:</strong><ul>${weak.map(w => `<li><a href="javascript:void 0" data-sec="${w.i}">${esc(w.h)}</a></li>`).join('')}</ul></div>` : '<div class="fb ok">Every section is secure. These questions now come back in your reviews to keep it that way.</div>'}
  ${rows.map(x => { const v = x.s.reduce((a, b) => a + b, 0) / x.s.length; return `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><span class="small">${esc(x.h)}</span><span class="small mute">${pct(v)}%</span></div>${bar(v)}</div>`; }).join('')}
  </div></section>`;
  $('#bk').onclick = () => show('topic', id);
  app.querySelectorAll('[data-sec]').forEach(a => a.onclick = async () => { show('topic', id); for (let t = 0; t < 40 && !document.getElementById('s' + a.dataset.sec); t++) await new Promise(r => setTimeout(r, 50)); document.getElementById('s' + a.dataset.sec)?.scrollIntoView(); });
  scrollTo(0, 0);
}

// ---------------- mocks ----------------
async function vMock() {
  const hist = (await db.all('mocks')).sort((a, b) => b.at - a.at);
  app.innerHTML = `<section class="sec"><div class="wrap"><h1>Mock exam</h1><p class="mute">A timed paper built from the library's questions${canGenerate() ? ', or freshly written by Claude' : ''}. Results feed your mastery and reviews.</p>
  <div class="card"><div class="grid2">
    <label>Track<select id="mt">${TRACKS.map(t => `<option value="${t.id}">${esc(t.name)} (${trackWritten(t.id)} lessons)</option>`).join('')}</select></label>
    <label>Cover<select id="ms"><option value="studied">Topics I have started</option><option value="all">Every topic with a lesson</option></select></label>
    <label>Questions<select id="mn"><option>10</option><option selected>20</option></select></label>
    <label>Minutes<input id="mm" type="number" min="5" max="180" value="75"></label>
    ${canGenerate() ? '<label>Questions from<select id="msrc"><option value="lib">The library</option><option value="ai">Freshly written by Claude</option></select></label>' : ''}
  </div><div class="row" style="margin-top:12px"><button class="primary" id="mgo">Start mock</button></div><p class="small mute" id="mst">For the real thing, also sit the official past papers linked in each track.</p></div>
  <h2 style="margin-top:24px">History</h2>${hist.length ? hist.slice(0, 30).map(m => `<div class="row card" style="margin-bottom:8px;justify-content:space-between"><span><strong>${esc(TRACK[m.track]?.name || m.track)}</strong><br><span class="small mute">${new Date(m.at).toLocaleDateString('en-GB')} · ${m.n} questions · ${m.minutes} min</span></span><b style="font-size:24px">${pct(m.score)}%</b></div>`).join('') : '<p class="mute">No mocks yet.</p>'}
  </div></section>`;
  const setMin = () => { $('#mm').value = $('#mt').value === 'tmua' ? Math.round(75 * +$('#mn').value / 20) : Math.round(+$('#mn').value * 3); };
  $('#mt').onchange = setMin; $('#mn').onchange = setMin; setMin();
  $('#mgo').onclick = startMock;
}
async function startMock() {
  const tid = $('#mt').value, n = +$('#mn').value, minutes = Math.max(5, +$('#mm').value || 30), st = $('#mst'), tr = TRACK[tid];
  const withLesson = tr.ids.filter(hasLesson);
  let ids = $('#ms').value === 'studied' ? withLesson.filter(id => topicState(id).attempts || topicState(id).lessonDone) : withLesson;
  if (!ids.length) ids = withLesson;
  if ($('#msrc')?.value === 'ai') {
    if (S.busy) return; S.busy = true; $('#mgo').disabled = true; st.textContent = 'Writing your paper. This can take a couple of minutes…';
    const pool = (ids.length ? ids : tr.ids);
    try {
      const r = json(await claude(`Write an original mock exam of exactly ${n} questions for ${tr.name}. Style: ${tr.style}. Cover these topics, weighting weak ones a little more: ${pool.map(id => TOPICS[id].name).join('; ')}. ${learner(tid)} ${tid === 'tmua' ? 'Every question is type mcq with 5 to 8 options.' : 'Mix mcq, numeric and written questions with marks.'} Difficulty rises through the paper. Add "topic" to each question, copied exactly from the list.
Reply with JSON only: {"questions":[...]} using items like {"type":"mcq","difficulty":2,"topic":"...","prompt":"...","options":["..."],"answer":0,"explanation":"..."}, {"type":"numeric",...,"answer":1.5,"tolerance":0.01}, {"type":"written",...,"marks":4,"markScheme":["..."],"modelAnswer":"..."}. LaTeX in $...$ with backslashes escaped for JSON.`, 20000));
      const byName = Object.fromEntries(pool.map(id => [TOPICS[id].name.toLowerCase(), id])), stamp = Date.now().toString(36);
      const items = (r.questions || []).filter(q => q && q.prompt).map((q, i) => ({ q: { ...q, id: 'g-' + stamp + i, generated: true }, topicId: byName[String(q.topic || '').toLowerCase()] || pool[0] }));
      S.busy = false; startRun(items, 'mock', () => show('mock'), { minutes, track: tid });
    } catch (e) { st.textContent = e.message; $('#mgo').disabled = false; S.busy = false; }
    return;
  }
  if (!ids.length) { st.textContent = 'This track has no lessons in the library yet.'; return; }
  const all = [];
  for (const id of ids) { const L = await getLesson(id); if (L) for (const q of L.questions) all.push({ q, topicId: id }); }
  if (!all.length) { st.textContent = 'No questions found for those topics.'; return; }
  const picked = shuffle(all).slice(0, n).sort((a, b) => (a.q.difficulty || 1) - (b.q.difficulty || 1));
  startRun(picked, 'mock', () => show('mock'), { minutes, track: tid });
}
async function finishMock() {
  clearInterval(S.timer);
  const r = S.run; if (!r || r.marking) return; r.marking = true; try { capture(); } catch {}
  const out = r.items.map(({ q, topicId }, i) => ({ q, topicId, a: r.answers[i], s: autoMark(q, r.answers[i]), res: {} }));
  const written = out.filter(o => o.s === null);
  const finalise = async () => {
    for (const o of out) { if (o.a == null || o.a === '') o.s = 0; await record(o.topicId, o.q, o.s); if (o.s < 0.6) addMistake(o.topicId, o.res.mistake || ('Mock miss: ' + String(o.q.prompt).replace(/\$/g, '').slice(0, 80))); }
    const score = out.reduce((x, o) => x + o.s, 0) / out.length, m = { id: 'm' + Date.now().toString(36), track: r.track, n: out.length, score: +score.toFixed(3), at: Date.now(), minutes: Math.round((Date.now() - r.start) / 60e3) };
    await db.put('mocks', m); S.run = null; RECENT[ymd()] = S.month.days[ymd().slice(8)];
    app.innerHTML = `<section class="sec"><div class="wrap"><button class="back" id="bk">← Mock exams</button><h1>${pct(score)}%</h1><p class="mute">${esc(TRACK[r.track].name)} · ${out.length} questions · ${m.minutes} minutes</p>
    ${out.map((o, i) => `<div class="fb ${o.s >= 0.6 ? 'ok' : 'no'}"><strong>Q${i + 1} · ${esc(TOPICS[o.topicId]?.name || '')}</strong>${md(o.q.prompt)}
      <p class="small"><strong>Your answer:</strong> ${o.q.type === 'mcq' ? (o.a != null ? mdInline(o.q.options[o.a]) : 'none') : esc(o.a || 'none')} · ${o.q.type === 'mcq' ? '<strong>Correct:</strong> ' + mdInline(o.q.options[o.q.answer]) : o.q.type === 'numeric' ? '<strong>Correct:</strong> ' + esc(o.q.answer) : '<strong>Marks:</strong> ' + esc(o.res.marks || '0')}</p>
      ${o.res.feedback ? md(o.res.feedback) : ''}<details><summary>Explanation</summary>${md(o.q.explanation)}</details></div>`).join('')}</div></section>`;
    $('#bk').onclick = () => show('mock'); typeset(); scrollTo(0, 0);
  };
  if (!written.length) return finalise();
  let k = 0;
  const next = () => {
    if (k >= written.length) return finalise();
    const o = written[k];
    if (!o.a) { o.s = 0; o.res = { marks: `0/${o.q.marks}` }; k++; return next(); }
    app.innerHTML = `<section class="sec"><div class="wrap"><h1>Mark your written answers</h1><p class="mute">${k + 1} of ${written.length}</p><div class="q">${md(o.q.prompt)}</div><div class="card"><strong>Your answer</strong><p style="white-space:pre-wrap">${esc(o.a)}</p></div><div id="fb"></div></div></section>`;
    S.run.i = r.items.findIndex(x => x.q === o.q);
    selfMarkUI(o.q, o.a, res => { o.s = res.score; o.res = res; k++; next(); });
    typeset();
  };
  next();
}


// ---------------- visuals ----------------
const withViz = h => h.replace(/<p>\[\[viz:(\d+)\]\]<\/p>/g, '<figure data-viz="$1"></figure>');
window.typesetEl = el => typeset(el);

// ---------------- free resources and video notes ----------------
function resRow(r, topicId) {
  return `<div class="res"><div class="row" style="justify-content:space-between;align-items:baseline;gap:8px"><a href="${esc(r.url)}" target="_blank" rel="noopener"><strong>${esc(r.title)}</strong></a><span class="badge">${RTYPE[r.type]}</span></div>
  <div class="small mute">${esc(r.by)}</div><p class="small" style="margin:6px 0">${esc(r.about)}</p>${r.fast ? `<p class="small" style="margin:0 0 6px"><b>Fastest route:</b> ${esc(r.fast)}</p>` : ''}
  ${isAV(r) ? `<button class="small" data-vn="${esc(r.id)}" data-vt="${esc(topicId || '')}">Make notes from a transcript</button>` : ''}</div>`;
}
function resCard(id) {
  const rs = resFor(id); if (!rs.length) return '';
  const first = rs.slice(0, 4), rest = rs.slice(4);
  return `<div class="card" style="margin-top:20px" id="rsc"><h2>Free resources for this topic</h2><p class="small mute">Reading is usually faster than watching, so books and notes come first. For any video, paste its transcript to get notes in seconds.</p>
  ${first.map(r => resRow(r, id)).join('')}${rest.length ? `<details><summary class="small">${rest.length} more</summary>${rest.map(r => resRow(r, id)).join('')}</details>` : ''}</div>`;
}
function wireRes(topicId) { app.querySelectorAll('[data-vn]').forEach(b => b.onclick = () => show('vnotes', { res: b.dataset.vn, topic: b.dataset.vt || topicId || '' })); }
async function vLibrary() {
  const f = S.libf || (S.libf = { track: '', type: '', q: '' }), notes = (await db.all('notes')).sort((a, b) => b.created - a.created);
  const list = () => {
    const q = f.q.toLowerCase(), rs = RES.filter(r => (!f.track || r.units.some(u => u.startsWith(f.track + '|'))) && (!f.type || r.type === f.type) && (!q || (r.title + ' ' + r.by + ' ' + r.about).toLowerCase().includes(q))).sort((a, b) => RORDER[a.type] - RORDER[b.type]);
    $('#rl').innerHTML = rs.length ? rs.map(r => resRow(r, '')).join('') : '<p class="mute">Nothing matches.</p>'; $('#rn').textContent = rs.length + ' of ' + RES.length; wireRes('');
  };
  app.innerHTML = `<section class="sec"><div class="wrap"><button class="back" id="bk">← Syllabus</button><h1>Free resources</h1>
  <p class="mute">Every link was checked when it was added. Each topic page shows the resources for its unit; this is the whole catalogue.</p>
  <div class="card"><h2>Watch less: turn videos into notes</h2><ol class="small" style="padding-left:18px;margin:0 0 8px">
    <li>Open the video on YouTube. Below the video, open the description and choose <b>Show transcript</b> (on the phone app it is at the bottom of the description).</li>
    <li>Turn timestamps off from the transcript's menu if you can, then select all the text and copy it.</li>
    <li>Choose <b>Make notes from a transcript</b> on any video resource here, and paste. ${canGenerate() ? 'Claude turns it into structured notes with recall questions.' : 'The app cleans it into readable text (add an API key in More and Claude will turn it into structured notes and questions).'}</li></ol>
    <p class="small mute" style="margin:0">Reading a transcript takes about a third of the time of watching. Notes stay on this device and go into your backups.</p>
    <div class="row" style="margin-top:8px"><button id="newvn">Paste a transcript</button></div></div>
  ${notes.length ? `<h2 style="margin-top:20px">Your video notes</h2>${notes.map(n => `<button class="topic" data-note="${esc(n.id)}"><span style="flex:1">${esc(n.title)}<br><span class="small mute">${esc(RES.find(r => r.id === n.res)?.title || 'Video')} · ${new Date(n.created).toLocaleDateString('en-GB')}${n.notes ? '' : ' · plain transcript'}</span></span></button>`).join('')}` : ''}
  <h2 style="margin-top:20px">Catalogue <span class="small mute" id="rn"></span></h2>
  <div class="grid2" style="margin-bottom:8px"><select id="ft"><option value="">All tracks</option>${TRACKS.map(t => `<option value="${t.id}" ${f.track === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select>
  <select id="fy"><option value="">All types</option>${Object.entries(RTYPE).map(([k, v]) => `<option value="${k}" ${f.type === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
  <input id="fq" type="search" placeholder="Search titles and descriptions" value="${esc(f.q)}">
  <div id="rl" style="margin-top:12px"></div></div></section>`;
  $('#bk').onclick = () => show('tracks');
  $('#ft').onchange = e => { f.track = e.target.value; list(); }; $('#fy').onchange = e => { f.type = e.target.value; list(); }; $('#fq').oninput = e => { f.q = e.target.value; list(); };
  $('#newvn').onclick = () => show('vnotes', { res: '', topic: '' });
  app.querySelectorAll('[data-note]').forEach(b => b.onclick = () => show('vnote', b.dataset.note));
  list();
}
function cleanTranscript(t) {
  t = String(t).replace(/\r/g, '').split('\n').map(l => l.trim()).filter(l => l && !/^\d{1,2}(:\d{2}){1,2}$/.test(l) && !/^\d+ (seconds?|minutes?)(, \d+ seconds?)?$/i.test(l))
    .map(l => l.replace(/^\d{1,2}(:\d{2}){1,2}\s*/, '')).join(' ').replace(/\[(music|applause|laughter|inaudible)\]/gi, '').replace(/\s+/g, ' ').trim();
  const sent = t.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [t], paras = [];
  if (sent.length < 3) { const w = t.split(' '); for (let i = 0; i < w.length; i += 110) paras.push(w.slice(i, i + 110).join(' ')); return paras.join('\n\n'); }
  for (let i = 0; i < sent.length; i += 5) paras.push(sent.slice(i, i + 5).join(' ').trim());
  return paras.join('\n\n');
}
function vNoteNew() {
  const prm = S.param || {}, r = RES.find(x => x.id === prm.res), T = TOPICS[prm.topic];
  app.innerHTML = `<section class="sec"><div class="wrap"><button class="back" id="bk">← Back</button><h1>Notes from a video</h1>
  ${r ? `<p class="mute">From <a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>${T ? ' · for ' + esc(T.name) : ''}</p>` : ''}
  <label for="vt">Which lecture or video?</label><input id="vt" placeholder="e.g. Lecture 9: Breadth-first search">
  <label for="vu" style="margin-top:8px">Link (optional)</label><input id="vu" placeholder="https://www.youtube.com/watch?v=…">
  <label for="vx" style="margin-top:8px">Transcript</label><textarea id="vx" rows="10" placeholder="Paste the transcript here. Timestamps are removed for you."></textarea>
  <div class="row" style="margin-top:8px">${canGenerate() ? '<button class="primary" id="vgo">Make notes with Claude</button>' : ''}<button id="vplain" ${canGenerate() ? '' : 'class="primary"'}>Save as readable text</button></div><p class="small mute" id="vst"></p></div></section>`;
  $('#bk').onclick = () => (T ? show('topic', prm.topic) : show('library'));
  const base = () => { const raw = $('#vx').value.trim(); if (raw.split(/\s+/).length < 40) { $('#vst').textContent = 'Paste the whole transcript first.'; return null; } return { id: 'vn-' + Date.now().toString(36), res: prm.res || '', topic: prm.topic || '', title: $('#vt').value.trim() || (r ? r.title : 'Video notes'), url: $('#vu').value.trim(), created: Date.now(), transcript: cleanTranscript(raw), notes: '', cards: [] }; };
  $('#vplain').onclick = async () => { const n = base(); if (!n) return; await db.put('notes', n); show('vnote', n.id); };
  if ($('#vgo')) $('#vgo').onclick = async () => {
    const n = base(); if (!n) return; $('#vgo').disabled = true; $('#vst').textContent = 'Writing notes… a long lecture takes up to a minute.';
    try {
      const out = await claude(`Below is the transcript of a lecture or video${r ? ` from "${r.title}" by ${r.by}` : ''}, titled "${n.title}"${T ? `, studied for the topic "${T.name}" (${TRACK[T.track].name})` : ''}. Turn it into study notes for an ambitious student who wants to learn this without watching the video.
Write British English Markdown with LaTeX in $...$ for maths. Use exactly these level-2 headings in this order:
## In one paragraph
## Key ideas
(each idea as a short bold name followed by a clear explanation; keep every definition, theorem, condition and formula the speaker gives, and fix obvious transcription errors in technical terms)
## Worked examples from the lecture
(each example the speaker works through, with the steps; write "None" if there are none)
## Pitfalls the lecturer flags
## Check yourself
(8 to 12 lines in pairs: "Q: question" on one line, "A: answer" on the next; mix recall, explanation and one application question)
Do not add material that is not in the transcript except to correct a clear error, which you mark as "(correction)".

Transcript:
${n.transcript.slice(0, 120000)}`, 8000);
      n.notes = out; n.cards = [...out.matchAll(/^Q:\s*(.+)\nA:\s*(.+)$/gm)].map(m => ({ q: m[1].trim(), a: m[2].trim() }));
      await db.put('notes', n); show('vnote', n.id);
    } catch (e) { $('#vst').textContent = e.message; $('#vgo').disabled = false; }
  };
}
async function vNote() {
  const n = await db.get('notes', S.param); if (!n) return show('library');
  const r = RES.find(x => x.id === n.res), body = n.notes ? n.notes.replace(/## Check yourself[\s\S]*$/, '') : '';
  app.innerHTML = `<section class="sec"><div class="wrap"><button class="back" id="bk">← Free resources</button><h1>${esc(n.title)}</h1>
  <p class="mute small">${r ? esc(r.title) + ' · ' : ''}${n.url ? `<a href="${esc(n.url)}" target="_blank" rel="noopener">open the video</a> · ` : ''}${new Date(n.created).toLocaleDateString('en-GB')}${n.topic && TOPICS[n.topic] ? ` · <a href="javascript:void 0" id="tt">${esc(TOPICS[n.topic].name)}</a>` : ''}</p>
  <div class="lesson">${n.notes ? md(body) : ''}
  ${n.cards.length ? `<h2>Check yourself</h2><div class="flash">${n.cards.map(c => `<details class="card"><summary>${mdInline(c.q)}</summary>${md(c.a)}</details>`).join('')}</div>` : ''}
  <details ${n.notes ? '' : 'open'}><summary>${n.notes ? 'Full transcript' : 'Transcript, cleaned for reading'}</summary>${n.transcript.split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')}</details></div>
  <div class="row" style="margin-top:16px">${!n.notes && canGenerate() ? '<button class="primary" id="mk">Make notes with Claude</button>' : ''}<button id="del">Delete these notes</button></div><p class="small mute" id="vst"></p></div></section>`;
  $('#bk').onclick = () => show('library');
  if ($('#tt')) $('#tt').onclick = () => show('topic', n.topic);
  $('#del').onclick = async () => { if ($('#del').dataset.sure !== '1') { $('#del').dataset.sure = '1'; $('#del').textContent = 'Tap again to delete'; return; } await db.del('notes', n.id); show('library'); };
  if ($('#mk')) $('#mk').onclick = () => { S.param = { res: n.res, topic: n.topic }; vNoteNew(); $('#vt').value = n.title; $('#vu').value = n.url; $('#vx').value = n.transcript; };
}

// ---------------- projects ----------------
const SUBJ = { maths: 'Mathematics', cs: 'Computer science', ds: 'Data science' };
const LEVELS = ['Not yet', 'Developing', 'Secure', 'Excellent'];
const PERSONA = { maths: 'a Cambridge mathematics supervisor who also referees for a journal', cs: 'a staff software engineer leading a design and code review', ds: 'a senior data scientist who reviews methods papers for a bioinformatics journal' };
async function vProjects() {
  const states = Object.fromEntries((await db.all('projects')).map(p => [p.id, p]));
  const groups = ['maths', 'cs', 'ds'].map(sj => [sj, Object.entries(PROJ).filter(([, p]) => p.subject === sj)]);
  const label = st => !st ? '' : { active: 'in progress', submitted: 'submitted', reviewed: 'reviewed' }[st.status] || '';
  app.innerHTML = `<section class="sec"><div class="wrap"><button class="back" id="bk">← Syllabus</button><h1>Projects</h1>
  <p class="mute">Mini projects take a few hours and test whether you can apply a topic to a new situation. Major projects take weeks, end up on your GitHub, and are judged like real work: by a rubric, with the questions a reviewer would ask. You write every word and line of code; critique tells you how to make it better.</p>
  ${groups.map(([sj, ps]) => ps.length ? `<div class="unit">${SUBJ[sj]}</div>${ps.sort((a, b) => (a[1].kind > b[1].kind ? -1 : 1)).map(([pid, p]) => `<button class="topic" data-proj="${esc(pid)}"><span class="badge">${p.kind}</span><span style="flex:1">${esc(p.title)}<br><span class="small mute">${p.hours} hours${p.github ? ' · GitHub' : ''}${label(states[pid]) ? ' · ' + label(states[pid]) : ''}</span></span></button>`).join('')}` : '').join('')}
  <p class="small mute" style="margin-top:16px">New projects arrive with app updates, alongside new lessons.</p></div></section>`;
  $('#bk').onclick = () => show('tracks');
  app.querySelectorAll('[data-proj]').forEach(b => b.onclick = () => show('project', b.dataset.proj));
}
async function vProject() {
  const pid = S.param, meta = PROJ[pid];
  app.innerHTML = '<section class="sec"><div class="wrap"><p class="mute">Opening project…</p></div></section>';
  let P;
  try { P = LessonParser.parseProject(await (await fetch('content/projects/' + pid + '.md')).text()).project; } catch { app.innerHTML = '<section class="sec"><div class="wrap"><p>Could not open this project.</p></div></section>'; return; }
  const st = (await db.get('projects', pid)) || { id: pid, status: '', writeup: '', repo: '', self: {}, critiques: [] };
  const save = () => { st.updated = Date.now(); return db.put('projects', st); };
  const topicLinks = P.topics.filter(t => TOPICS[t]).map(t => `<a href="javascript:void 0" data-topic="${esc(t)}">${esc(TOPICS[t].name)}</a>`).join(' · ');
  app.innerHTML = `<section class="sec"><div class="wrap"><button class="back" id="bk">← Projects</button>
  <p class="mute small" style="margin:0">${SUBJ[P.subject]} · ${P.kind === 'major' ? 'Major project' : 'Mini project'} · about ${P.hours} hours${P.github ? ' · goes on GitHub' : ''}</p>
  <h1>${esc(P.title)}</h1>
  <p class="small">Topics: ${topicLinks || 'none'}</p>
  <nav class="toc">${P.sections.map((x, i) => `<a href="javascript:void 0" data-go="p${i}">${esc(x.heading)}</a>`).join('')}<a href="javascript:void 0" data-go="work">Your work</a></nav>
  <div class="lesson">${P.sections.map((x, i) => `<h2 id="p${i}">${esc(x.heading)}</h2>${md(x.body)}`).join('')}</div>
  <div class="card" id="work" style="margin-top:22px"><h2>Your work</h2>
    ${st.status ? `<p class="small mute">Status: ${esc(st.status)}${st.started ? ' · started ' + new Date(st.started).toLocaleDateString('en-GB') : ''}</p>` : '<button class="primary" id="startp">Start this project</button>'}
    <div id="ws" ${st.status ? '' : 'hidden'}>
      <label for="wu" style="margin-top:10px">Your write-up: decisions, reasoning, results and answers to the reviewer questions. For code-heavy work, summarise and paste the key parts.</label>
      <textarea id="wu" rows="12">${esc(st.writeup)}</textarea>
      ${P.github ? `<label for="repo" style="margin-top:8px">GitHub repository link</label><input id="repo" type="url" inputmode="url" placeholder="https://github.com/…" value="${esc(st.repo)}">` : ''}
      <p class="small mute" id="saved"></p>
      <h3 style="margin-top:16px">Rubric</h3><p class="small mute">Judge yourself honestly on each criterion before asking for critique.</p>
      ${P.rubric.map((c, i) => `<div style="margin:10px 0"><strong>${esc(c.name)}</strong><div class="small mute">${mdInline(c.excellent)}</div><div class="chips" style="margin-top:6px">${LEVELS.map((l, k) => `<button data-r="${i}" data-l="${k}" aria-pressed="${st.self[c.name] === k}">${l}</button>`).join('')}</div></div>`).join('')}
      <div class="row" style="margin-top:14px">${canGenerate() ? '<button class="primary" id="crit">Get a critique from Claude</button>' : ''}<button id="copyrev">Copy for review in Claude chat</button></div>
      <p class="small mute" id="critst">${canGenerate() ? '' : 'Add your API key in More to get critiques inside the app, or copy your work and paste it into a Claude chat.'}</p>
      <div id="crits">${st.critiques.slice().reverse().map(c => `<div class="fb"><strong>Critique · ${new Date(c.at).toLocaleDateString('en-GB')}</strong>${md(c.text)}</div>`).join('')}</div>
    </div></div></div></section>`;
  $('#bk').onclick = () => show('projects');
  app.querySelectorAll('[data-topic]').forEach(a => a.onclick = () => show('topic', a.dataset.topic));
  app.querySelectorAll('[data-go]').forEach(a => a.onclick = () => document.getElementById(a.dataset.go)?.scrollIntoView({ behavior: 'smooth' }));
  if ($('#startp')) $('#startp').onclick = async () => { st.status = 'active'; st.started = Date.now(); await save(); render(); };
  let tmr;
  const autosave = () => { clearTimeout(tmr); tmr = setTimeout(async () => { st.writeup = $('#wu').value; if ($('#repo')) st.repo = $('#repo').value.trim(); await save(); $('#saved').textContent = 'Saved ' + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }, 800); };
  $('#wu').oninput = autosave; if ($('#repo')) $('#repo').oninput = autosave;
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = async () => { const c = P.rubric[+b.dataset.r]; st.self[c.name] = +b.dataset.l; await save(); app.querySelectorAll(`[data-r="${b.dataset.r}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); });
  const reviewText = () => `Please critique my ${P.kind} project as ${PERSONA[P.subject]}. Do not rewrite my work; critique it honestly against the rubric.\n\nPROJECT: ${P.title}\n\nBRIEF:\n${P.sections.filter(x => /scenario|requirements|constraints|deliverables|success/i.test(x.heading)).map(x => '## ' + x.heading + '\n' + x.body).join('\n\n')}\n\nRUBRIC:\n${P.rubric.map(c => '- ' + c.name + ': ' + c.excellent).join('\n')}\n\nQUESTIONS A REVIEWER WILL ASK:\n${(P.sections.find(x => /questions a reviewer/i.test(x.heading)) || {}).body || ''}\n\nMY SELF-ASSESSMENT:\n${P.rubric.map(c => '- ' + c.name + ': ' + (st.self[c.name] != null ? LEVELS[st.self[c.name]] : 'not rated')).join('\n')}\n\n${st.repo ? 'REPOSITORY: ' + st.repo + '\n\n' : ''}MY WRITE-UP:\n${$('#wu').value}`;
  $('#copyrev').onclick = async () => { try { await navigator.clipboard.writeText(reviewText()); toast('Copied. Paste it into a Claude chat.'); } catch { let t = $('#revtxt'); if (!t) { t = document.createElement('textarea'); t.id = 'revtxt'; t.rows = 8; t.readOnly = true; $('#copyrev').closest('.row').after(t); } t.value = reviewText(); t.select(); toast('Select all the text in the new box and copy it.'); } };
  if ($('#crit')) $('#crit').onclick = async () => {
    const wu = $('#wu').value.trim(); if (wu.split(/\s+/).length < 80) { $('#critst').textContent = 'Write more first: a critique needs something substantial to work with.'; return; }
    $('#crit').disabled = true; $('#critst').textContent = 'Reviewing your work. This can take a minute…';
    try {
      const text = await claude(reviewText() + `\n\nFORMAT YOUR CRITIQUE IN MARKDOWN:\n1. One-paragraph overall judgement, as you would give it in person.\n2. For each rubric criterion: the level (${LEVELS.join(', ')}), evidence quoted or referenced from the write-up, and what would raise it one level.\n3. Where my self-assessment differs from yours, say so.\n4. The three reviewer questions I answered least well, and what a strong answer would need.\n5. The three most valuable next steps, in order.\nBe rigorous, specific and honest: I want to reach the top of a Cambridge cohort. British English.`, 4000);
      st.critiques = [...st.critiques, { at: Date.now(), text }].slice(-10); st.status = 'reviewed'; await save(); render();
    } catch (e) { $('#critst').textContent = e.message; $('#crit').disabled = false; }
  };
}

// ---------------- progress ----------------
async function vProgress() {
  RECENT = await monthsBack(2);
  const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return { k: ymd(d), lab: d.toLocaleDateString('en-GB', { weekday: 'narrow' }), v: RECENT[ymd(d)] || {} }; });
  const maxM = Math.max(10, ...days.map(d => d.v.minutes || 0));
  const months = await db.all('months');
  let mins = 0, ans = 0, cor = 0; for (const m of months) for (const d of Object.values(m.days)) { mins += d.minutes || 0; ans += d.answered || 0; cor += d.correct || 0; }
  const weak = Object.entries(S.topics).filter(([id, t]) => TOPICS[id] && t.attempts >= 2).sort((a, b) => a[1].mastery - b[1].mastery).slice(0, 6);
  const mocks = (await db.all('mocks')).sort((a, b) => a.at - b.at).slice(-12);
  app.innerHTML = `<section class="sec"><div class="wrap"><h1>Progress</h1>
  <div class="stats"><div class="stat"><b>${streak()}</b><span>day streak</span></div><div class="stat"><b>${Math.round(mins)}</b><span>minutes trained</span></div><div class="stat"><b>${ans ? pct(cor / ans) : 0}%</b><span>accuracy (${Math.round(ans)} answered)</span></div></div>
  <h2 style="margin-top:22px">Last 14 days</h2><div class="days" aria-label="Minutes per day">${days.map(d => `<i title="${d.k}: ${Math.round(d.v.minutes || 0)} min" style="height:${(d.v.minutes || 0) / maxM * 100}%"></i>`).join('')}</div>
  <div class="days" style="height:auto;margin-top:4px">${days.map(d => `<span class="small mute" style="text-align:center">${d.lab}</span>`).join('')}</div>
  <h2 style="margin-top:24px">Mastery by track</h2>${TRACKS.map(t => `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><span>${esc(t.name)}</span><span class="small mute">${trackStarted(t.id)}/${t.ids.length} · ${pct(trackMastery(t.id))}%</span></div>${bar(trackMastery(t.id))}</div>`).join('')}
  <h2 style="margin-top:24px">Work on these next</h2>${weak.length ? weak.map(([id, t]) => `<button class="topic" data-topic="${esc(id)}">${dot(t.mastery, 1)}<span style="flex:1">${esc(TOPICS[id].name)}<br><span class="small mute">${esc(TRACK[TOPICS[id].track].short)}</span></span><span class="small mute">${pct(t.mastery)}%</span></button>`).join('') : '<p class="mute">Answer a few questions and your weakest topics will show here.</p>'}
  <h2 style="margin-top:24px">Mock scores</h2>${mocks.length ? `<div class="days" style="grid-template-columns:repeat(${mocks.length},minmax(0,1fr))">${mocks.map(m => `<i title="${esc(TRACK[m.track]?.short)} ${pct(m.score)}%" style="height:${pct(m.score)}%"></i>`).join('')}</div>` : '<p class="mute">No mocks yet.</p>'}
  </div></section>`;
  app.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => show('topic', b.dataset.topic));
}

// ---------------- settings, backup ----------------
async function exportData() {
  const data = { format: 'studygym-backup', version: 2, exportedAt: new Date().toISOString(), stores: {} };
  for (const s of STORES) data.stores[s] = s === 'kv' ? { profile: { ...S.profile, apiKey: '' }, due: S.due } : await db.all(s);
  return JSON.stringify(data);
}
async function importData(text) {
  const d = JSON.parse(text);
  if (d.format !== 'studygym-backup' || !d.stores) throw new Error('That is not a Study Gym backup file.');
  for (const s of STORES) await db.clear(s);
  const key = S.profile.apiKey;
  await db.put('kv', { ...d.stores.kv.profile, apiKey: key }, 'profile'); await db.put('kv', d.stores.kv.due || {}, 'due');
  for (const s of STORES.slice(1)) for (const v of d.stores[s] || []) await db.put(s, v);
}
async function vSettings() {
  const counts = {}; for (const s of STORES) counts[s] = await db.count(s);
  let usage = ''; try { const e = await navigator.storage.estimate(); usage = `${(e.usage / 1048576).toFixed(1)} MB used`; } catch {}
  const written = Object.keys(LIB).length;
  app.innerHTML = `<section class="sec"><div class="wrap"><h1>More</h1>
  <div class="card"><h2>Backup and move between devices</h2><p class="small">Everything is stored on this device only. Back up regularly, and use the same file to move your progress to your laptop or phone.${S.profile.lastExport ? ` Last backup: ${new Date(S.profile.lastExport).toLocaleDateString('en-GB')}.` : ' No backup yet.'}</p>
    <div class="row"><button class="primary" id="exp">Back up now</button><button id="cpy">Copy backup as text</button></div>
    <p class="small mute" style="margin-top:14px">Restore: choose a backup file or paste its text. This replaces the progress on this device.</p>
    <input type="file" id="impf" accept=".json,application/json">
    <textarea id="impt" rows="3" placeholder="…or paste backup text here" style="margin-top:8px"></textarea>
    <div class="row" style="margin-top:8px"><button id="imp">Restore</button></div><p class="small" id="impst"></p></div>
  <div class="card" style="margin-top:12px"><h2>Claude (optional)</h2><p class="small">With your own Anthropic API key, the app can write lessons for topics not yet in the library, write fresh questions, mark written answers and answer tutor questions. Usage is billed to your API account, separately from any Claude subscription. The key stays on this device and is never included in backups.</p>
    <label for="key">API key</label><input id="key" type="password" autocomplete="off" value="${esc(S.profile.apiKey)}" placeholder="sk-ant-…">
    <label for="mdl" style="margin-top:8px">Model</label><input id="mdl" value="${esc(S.profile.model)}">
    <div class="row" style="margin-top:8px"><button id="savek">Save</button><button id="clrk">Remove key</button></div></div>
  <div class="card" style="margin-top:12px"><h2>Library</h2><p class="small">${written} of ${Object.keys(TOPICS).length} full lessons written. New lessons arrive with app updates, without touching your progress.</p>
    <p class="small mute">Stored here: ${counts.topics} topic records, ${counts.cards} review decks, ${counts.months} monthly logs, ${counts.mocks} mocks, ${counts.gen} AI lessons. ${usage}</p></div>
  </div></section>`;
  $('#exp').onclick = async () => {
    const text = await exportData(), name = `study-gym-backup-${ymd()}.json`, file = new File([text], name, { type: 'application/json' });
    let ok = false;
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Study Gym backup' }); ok = true; } } catch {}
    if (!ok) { try { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); a.remove(); ok = true; } catch {} }
    S.profile.lastExport = Date.now(); saveProfile();
    toast(ok ? 'Backup created' : 'Use "Copy backup as text" instead');
  };
  $('#cpy').onclick = async () => { const t = await exportData(); try { await navigator.clipboard.writeText(t); S.profile.lastExport = Date.now(); saveProfile(); toast('Backup copied. Paste it into a note or email to yourself.'); } catch { $('#impt').value = t; $('#impt').select(); toast('Select and copy the text in the box.'); } };
  $('#imp').onclick = async () => {
    const st = $('#impst');
    try {
      const f = $('#impf').files[0], text = f ? await f.text() : $('#impt').value.trim();
      if (!text) { st.textContent = 'Choose a file or paste the text first.'; return; }
      if ($('#imp').dataset.sure !== '1') { $('#imp').dataset.sure = '1'; $('#imp').textContent = 'Tap again to replace everything on this device'; return; }
      await importData(text); st.textContent = 'Restored. Reloading…'; setTimeout(() => location.reload(), 800);
    } catch (e) { st.textContent = e.message; }
  };
  $('#savek').onclick = () => { S.profile.apiKey = $('#key').value.trim(); S.profile.model = $('#mdl').value.trim() || 'claude-sonnet-5-5'; saveProfile(); toast('Saved'); };
  $('#clrk').onclick = () => { S.profile.apiKey = ''; saveProfile(); $('#key').value = ''; toast('Key removed'); };
}

// ---------------- boot ----------------
$('#loading').remove();
const h = location.hash.slice(1);
show(['tracks', 'mock', 'progress', 'settings'].includes(h) ? h : 'today');
})().catch(e => { document.body.insertAdjacentHTML('beforeend', `<p style="padding:20px">The app failed to start: ${String(e && e.message || e).replace(/</g, '&lt;')}</p>`); });
