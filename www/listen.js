/* Listen mode: reads a rendered lesson aloud, sentence by sentence.
   The script is built on the device from the lesson already on screen:
   maths goes through Speech Rule Engine (MathML that KaTeX already outputs),
   code, tables and diagrams become short spoken notes, and recall cards
   pause so you can answer before the answer is read.
   Voice: the phone's own text-to-speech (Capacitor plugin) or the browser's. */
(function (root) {
  'use strict';
  const RATES = [0.8, 1, 1.25, 1.5, 1.75, 2];
  const THINK_MS = 6000;
  const KEY = id => 'sg-listen-' + id;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  /* ---------- maths to words ---------- */
  let sre = null, sreLoading = null;
  function loadSRE() {
    if (sre) return Promise.resolve(sre);
    if (sreLoading) return sreLoading;
    sreLoading = new Promise(res => {
      const done = async () => {
        try {
          const S = root.SRE;
          await S.setupEngine({ locale: 'en', domain: 'clearspeak', modality: 'speech', json: new URL('vendor/sre/mathmaps', location.href).href.replace(/\/$/, '') });
          if (S.engineReady) await S.engineReady();
          S.toSpeech('<math><mi>x</mi></math>');
          sre = S;
        } catch (e) { console.warn('Speech Rule Engine unavailable, using simple maths reading', e); }
        res(sre);
      };
      setTimeout(() => res(sre), 6000); // never let maths speech block playback
      if (root.SRE) return done();
      root.SREfeature = { json: new URL('vendor/sre/mathmaps', location.href).href.replace(/\/$/, ''), locale: 'en', domain: 'clearspeak', modality: 'speech', delay: false };
      const s = document.createElement('script'); s.src = 'vendor/sre/sre.js'; s.onload = done; s.onerror = () => res(null); document.head.append(s);
    });
    return sreLoading;
  }
  const FIX = [
    [/\bleft right double arrow\b/g, 'if and only if'], [/\bright double arrow\b/g, 'implies'], [/\bleft double arrow\b/g, 'is implied by'],
    [/\bnot sign\b/g, 'not'], [/\bthe 2 by 1 column matrix (\S+) (\S+)/g, '$1 choose $2'], [/\bright arrow\b/g, 'maps to'],
    [/\bopen paren\b/g, 'open bracket'], [/\bclose paren\b/g, 'close bracket'],
  ];
  const tidy = s => { for (const [a, b] of FIX) s = s.replace(a, b); return s.replace(/\s+/g, ' ').trim(); };
  // fallback when the engine has not loaded: read the TeX source plainly
  function texWords(t) {
    return t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1 over $2').replace(/\\sqrt\{([^{}]*)\}/g, 'root $1').replace(/\^\{?2\}?/g, ' squared').replace(/\^\{?3\}?/g, ' cubed')
      .replace(/\^\{([^{}]*)\}|\^(\S)/g, ' to the power $1$2').replace(/_\{([^{}]*)\}|_(\S)/g, ' sub $1$2').replace(/\\(Rightarrow|implies)/g, ' implies ').replace(/\\(Leftrightarrow|iff)/g, ' if and only if ')
      .replace(/\\le(q)?\b/g, ' less than or equal to ').replace(/\\ge(q)?\b/g, ' greater than or equal to ').replace(/\\ne(q)?\b/g, ' not equal to ').replace(/\\in\b/g, ' in ').replace(/\\forall/g, ' for all ').replace(/\\exists/g, ' there exists ')
      .replace(/\\neg|\\lnot/g, ' not ').replace(/\\land|\\wedge/g, ' and ').replace(/\\lor|\\vee/g, ' or ').replace(/\\times/g, ' times ').replace(/\\cdot/g, ' times ').replace(/\\pi/g, ' pi ').replace(/\\theta/g, ' theta ')
      .replace(/\\mathbb\{R\}/g, ' the real numbers ').replace(/\\mathbb\{Z\}/g, ' the integers ').replace(/\\mathbb\{N\}/g, ' the natural numbers ').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}]/g, ' ')
      .replace(/=/g, ' equals ').replace(/</g, ' less than ').replace(/>/g, ' greater than ').replace(/\+/g, ' plus ').replace(/(\s|^)-(\s|\d|[a-z])/g, '$1minus $2').replace(/\s+/g, ' ').trim();
  }
  const mathCache = new Map();
  function mathWords(k) {
    const math = k.querySelector('.katex-mathml math');
    const tex = k.querySelector('annotation')?.textContent || '';
    if (mathCache.has(tex)) return mathCache.get(tex);
    let out = '';
    if (sre && math) {
      try { const m = math.cloneNode(true); m.querySelector('annotation')?.remove(); const sem = m.querySelector('semantics'); if (sem) sem.replaceWith(...sem.childNodes); out = tidy(sre.toSpeech(m.outerHTML)); } catch { out = ''; }
    }
    if (!out) out = texWords(tex);
    mathCache.set(tex, out);
    return out;
  }

  /* ---------- building the script ---------- */
  function words(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll('.badge, .katex-html, button, .vz-ctrl, script, style').forEach(x => x.remove());
    c.querySelectorAll('.katex').forEach(k => k.replaceWith(' ' + mathWords(k) + ' '));
    c.querySelectorAll('code').forEach(x => { if (x.textContent.length > 40) x.replaceWith(' (code on screen) '); });
    return c.textContent.replace(/\s+/g, ' ').replace(/\s+([.,;:!?])/g, '$1').trim();
  }
  function sentences(t) {
    if (!t) return [];
    const protect = t.replace(/\b(e\.g|i\.e|etc|vs|cf|Dr|Mr|Mrs|Prof|Fig|approx)\./gi, m => m.replace('.', '\u2024'));
    const parts = protect.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(\u201c])/);
    const out = [];
    for (let p of parts) {
      p = p.replace(/\u2024/g, '.').trim(); if (!p) continue;
      while (p.length > 260) { const cut = p.lastIndexOf(', ', 240); const at = cut > 80 ? cut + 1 : 240; out.push(p.slice(0, at).trim()); p = p.slice(at).trim(); }
      out.push(p);
    }
    return out;
  }
  function build(lessonEl) {
    const q = []; let section = 0, title = '';
    const push = (el, text, extra = {}) => sentences(text).forEach((s, i) => q.push({ el, text: s, section, title, first: i === 0, ...extra }));
    const walk = node => {
      for (const c of node.children) {
        const tag = c.tagName.toLowerCase();
        if (c.matches('.flash')) {
          c.querySelectorAll(':scope > details').forEach((d, i) => {
            const sum = d.querySelector('summary'); const ans = d.cloneNode(true); ans.querySelector('summary').remove();
            push(d, `Recall ${i + 1}. ${words(sum)}`);
            q.push({ el: d, text: 'Answer it in your head.', section, title, think: THINK_MS });
            push(d, 'Answer. ' + words(ans), { reveal: d });
          });
        } else if (c.matches('figure[data-viz], figure')) {
          const cap = c.querySelector('figcaption'); push(c, 'Diagram on screen' + (cap ? ': ' + words(cap) : '.'));
        } else if (tag === 'pre') {
          const lines = c.textContent.trim().split('\n').length; const lang = (c.querySelector('code')?.className.match(/language-(\w+)/) || [])[1];
          const LANG = { ocaml: 'OCaml', ml: 'OCaml', python: 'Python', py: 'Python', js: 'JavaScript', javascript: 'JavaScript', java: 'Java', c: 'C', cpp: 'C plus plus', sql: 'SQL', r: 'R', bash: 'Shell', sh: 'Shell', pseudocode: 'Pseudocode', lmc: 'Little Man Computer' };
          const name = LANG[(lang || '').toLowerCase()];
          push(c, `${name ? name + ' code' : 'A worked layout'}, ${lines} line${lines > 1 ? 's' : ''}, shown on screen.`);
        } else if (tag === 'table') {
          push(c, `Table on screen with ${c.querySelectorAll('tr').length} rows.`);
        } else if (tag === 'details') {
          push(c, 'Solution.', { reveal: c }); walk(c);
        } else if (tag === 'summary' || c.matches('.badge, nav, .toc, .vz-ctrl')) {
          continue;
        } else if (/^h[1-4]$/.test(tag)) {
          if (tag === 'h2') { section++; title = c.textContent.trim(); }
          { const h = words(c); push(c, /[.?!:]$/.test(h) ? h : h + '.', { heading: true }); }
        } else if (tag === 'strong' && c.parentElement.matches('.we')) {
          push(c, (c.textContent.trim().startsWith('Example') ? 'Worked ' + c.textContent.trim().replace(/^Example/, 'example') : c.textContent.trim()) + '.');
        } else if (tag === 'li' && c.querySelector(':scope > p, :scope > ul, :scope > ol')) {
          walk(c);
        } else if (tag === 'p' || tag === 'li' || tag === 'blockquote' && !c.children.length) {
          push(c, words(c));
        } else if (c.children.length) {
          walk(c);
        } else if (c.textContent.trim()) {
          push(c, words(c));
        }
      }
    };
    walk(lessonEl);
    return q.filter(x => x.text && x.text !== '.');
  }

  /* ---------- voices ---------- */
  // Native voice on Android (Capacitor plugin). Looked up when needed, not at load,
  // so it works whatever order the scripts and the native bridge arrive in.
  let nativeCache;
  function getNative() {
    if (nativeCache) return nativeCache;
    const cap = root.Capacitor;
    const isNative = !!(cap && (cap.isNativePlatform ? cap.isNativePlatform() : cap.getPlatform && cap.getPlatform() !== 'web'));
    if (!isNative) return null;
    const reg = cap.registerPlugin || (root.capacitorExports && root.capacitorExports.registerPlugin);
    const tts = (cap.Plugins && cap.Plugins.TextToSpeech) || (reg && reg('TextToSpeech'));
    const awake = (cap.Plugins && cap.Plugins.KeepAwake) || (reg && reg('KeepAwake'));
    if (tts) nativeCache = { tts, awake };
    return nativeCache || null;
  }
  let webVoice = null;
  function pickVoice() {
    if (!root.speechSynthesis) return null;
    const vs = speechSynthesis.getVoices(); if (!vs.length) return null;
    return vs.find(v => v.lang === 'en-GB' && /natural|neural|online/i.test(v.name)) || vs.find(v => v.lang === 'en-GB') || vs.find(v => /^en/.test(v.lang)) || vs[0];
  }
  if (root.speechSynthesis) { webVoice = pickVoice(); speechSynthesis.onvoiceschanged = () => { webVoice = pickVoice(); }; }
  const available = () => !!(getNative() || root.speechSynthesis);
  let token = 0;
  function say(text, rate) {
    const my = ++token;
    const native = getNative();
    if (native) return native.tts.speak({ text, lang: 'en-GB', rate, pitch: 1, volume: 1, category: 'playback' }).then(() => my === token).catch(() => false);
    return new Promise(res => {
      const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = rate; if (webVoice) u.voice = webVoice;
      u.onend = () => res(my === token); u.onerror = () => res(false);
      speechSynthesis.speak(u);
    });
  }
  function hush() { token++; try { const native = getNative(); native ? native.tts.stop() : root.speechSynthesis && speechSynthesis.cancel(); } catch {} }
  let lock = null;
  async function awake(on) {
    try {
      const native = getNative();
      if (native && native.awake) { on ? await native.awake.keepAwake() : await native.awake.allowSleep(); return; }
      if (on && navigator.wakeLock && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); }
      if (!on && lock) { await lock.release(); lock = null; }
    } catch {}
  }

  /* ---------- player ---------- */
  let P = null;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function ui() {
    let el = document.getElementById('player');
    if (el) return el;
    el = document.createElement('section'); el.id = 'player'; el.className = 'player'; el.setAttribute('aria-label', 'Listen mode');
    el.innerHTML = `<div class="wrap">
      <div class="pl-top"><span class="eyebrow" id="pl-sec"></span><button class="pl-x" id="pl-x" aria-label="Close Listen mode">✕</button></div>
      <p class="pl-cap" id="pl-cap" aria-live="off"></p>
      <div class="pl-bar"><i id="pl-prog"></i></div>
      <div class="pl-row">
        <button id="pl-speed" aria-label="Speed">1×</button>
        <button id="pl-back" aria-label="Previous sentence"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 6 5 12l6 6M19 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button id="pl-play" class="pl-play" aria-label="Play"></button>
        <button id="pl-fwd" aria-label="Next sentence"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 6 6 6-6 6M5 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button id="pl-next" aria-label="Next section">Next §</button>
      </div></div>`;
    document.body.append(el);
    return el;
  }
  const ICON = { play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>', pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>' };
  function paint() {
    if (!P) return;
    const it = P.q[P.i] || P.q[P.q.length - 1];
    document.getElementById('pl-sec').textContent = (it && it.title) || 'Introduction';
    document.getElementById('pl-cap').textContent = it ? it.text : '';
    document.getElementById('pl-prog').style.width = (100 * P.i / Math.max(1, P.q.length - 1)) + '%';
    const b = document.getElementById('pl-play'); b.innerHTML = P.playing ? ICON.pause : ICON.play; b.setAttribute('aria-label', P.playing ? 'Pause' : 'Play');
    document.getElementById('pl-speed').textContent = P.rate + '×';
    document.querySelectorAll('.speaking').forEach(e => e.classList.remove('speaking'));
    if (it && it.el) { it.el.classList.add('speaking'); if (P.follow) it.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  async function loop() {
    const me = P, gen = ++P.gen;
    const live = () => P === me && me.playing && me.gen === gen;
    while (live() && me.i < me.q.length) {
      const it = me.q[me.i]; paint(); store.set(KEY(me.id), me.i);
      if (it.reveal && it.reveal.tagName === 'DETAILS') it.reveal.open = true;
      let ok = await say(it.text, me.rate);
      if (!live()) return;
      if (ok && it.think) { await wait(it.think / Math.max(1, me.rate * 0.8)); if (!live()) return; }
      if (!ok) { me.playing = false; awake(false); paint(); alertish('The voice could not start. Check that a text-to-speech voice is installed in your phone settings (Settings, then search for text-to-speech), then press play again.'); return; }
      if (it.heading) { await wait(350); if (!live()) return; }
      me.i++;
    }
    if (live() && me.i >= me.q.length) { me.playing = false; me.i = 0; store.set(KEY(me.id), 0); paint(); document.getElementById('pl-cap').textContent = 'End of lesson. Well done. Practise the questions to lock it in.'; awake(false); }
  }
  function play() { if (!P || P.playing) return; P.playing = true; awake(true); paint(); loop(); }
  function pause() { if (!P) return; P.playing = false; P.gen++; hush(); paint(); awake(false); }
  function jump(i) { if (!P) return; const was = P.playing; P.playing = false; P.gen++; hush(); P.i = Math.max(0, Math.min(P.q.length - 1, i)); paint(); store.set(KEY(P.id), P.i); if (was) play(); }
  async function open(id, lessonEl, opts = {}) {
    if (!available()) { alertish('Listening needs a text-to-speech voice, and none is available on this device.'); return; }
    close();
    const el = ui(); el.hidden = false; document.body.classList.add('listening');
    document.getElementById('pl-cap').textContent = 'Preparing the lesson for listening…';
    await loadSRE();
    const q = build(lessonEl);
    P = { id, q, i: Math.min(store.get(KEY(id), 0), q.length - 1), rate: store.get('sg-listen-rate', 1), playing: false, follow: true, gen: 0 };
    if (opts.fromStart) P.i = 0;
    document.getElementById('pl-x').onclick = close;
    document.getElementById('pl-play').onclick = () => P.playing ? pause() : play();
    document.getElementById('pl-back').onclick = () => jump(P.i - 1);
    document.getElementById('pl-fwd').onclick = () => jump(P.i + 1);
    document.getElementById('pl-next').onclick = () => { const s = P.q[P.i]?.section ?? 0; const k = P.q.findIndex((x, j) => j > P.i && x.section > s); jump(k < 0 ? P.q.length - 1 : k); };
    document.getElementById('pl-speed').onclick = () => { P.rate = RATES[(RATES.indexOf(P.rate) + 1) % RATES.length]; store.set('sg-listen-rate', P.rate); const was = P.playing; if (was) pause(); paint(); if (was) play(); };
    // tapping a paragraph while listening starts reading from there
    lessonEl.onclick = e => { if (!P || e.target.closest('a,button,summary,input,figure')) return; const blk = e.target.closest('p,li,h1,h2,h3,h4,details,figure,pre,table'); if (!blk) return; const k = P.q.findIndex(x => x.el === blk || blk.contains(x.el) || x.el.contains(blk)); if (k >= 0) jump(k); };
    // stop following the text when the reader scrolls by hand; resume on play
    const stopFollow = () => { if (P) P.follow = false; };
    addEventListener('touchmove', stopFollow, { passive: true }); addEventListener('wheel', stopFollow, { passive: true });
    P.unbind = () => { removeEventListener('touchmove', stopFollow); removeEventListener('wheel', stopFollow); lessonEl.onclick = null; };
    const origPlay = play;
    document.getElementById('pl-play').onclick = () => { if (P.playing) pause(); else { P.follow = true; origPlay(); } };
    paint();
    if (opts.autoplay !== false) play();
    return q.length;
  }
  function close() {
    if (!P && !document.getElementById('player')) return;
    if (P) { P.playing = false; P.gen++; } hush(); awake(false);
    if (P && P.unbind) P.unbind();
    P = null;
    document.querySelectorAll('.speaking').forEach(e => e.classList.remove('speaking'));
    const el = document.getElementById('player'); if (el) el.hidden = true;
    document.body.classList.remove('listening');
  }
  function alertish(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 4000); }

  root.Listen = { open, close, build, available, loadSRE, get state() { return P; }, _texWords: texWords, _sentences: sentences };
})(typeof window !== 'undefined' ? window : globalThis);
