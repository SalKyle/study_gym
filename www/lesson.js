/* Lesson file format parser. Shared by the app (browser) and the tools (Node).
 *
 * A lesson is a Markdown file:
 *
 *   ---
 *   id: tmua.paper-2-the-logic-of-arguments.if-a-then-b
 *   title: If A then B
 *   version: 1
 *   updated: 2026-12-27
 *   minutes: 90
 *   ---
 *   # Objectives            <- special sections (see SPECIAL below), bullet lists
 *   - ...
 *   # Any other heading     <- a teaching section, free Markdown + LaTeX ($...$, $$...$$)
 *   ...
 *   ::: example d2 | Title  <- worked example; "--- solution" splits question from solution
 *   ...
 *   --- solution
 *   ...
 *   :::
 *   ::: stretch | Title     <- stretch problem, same shape as an example
 *   # Retrieval             <- flashcards: lines "Q: ..." then "A: ..."
 *   # Questions             <- practice questions, each in a block:
 *   ::: q mcq d2 id=impl-01
 *   prompt
 *   - [ ] wrong option
 *   - [x] right option
 *   --- explanation
 *   ...
 *   :::
 *   ::: q numeric d1 id=impl-02 answer=0.5 tol=0.001
 *   ::: q written d3 id=impl-03 marks=4      (parts: --- markscheme (bullets), --- model, --- explanation)
 *   ::: viz <kind> key=value | Caption   <- a visual aid or interactive illustration, inside a teaching section;
 *   ...                                       it renders where it stands. Kinds and body formats: see viz.js.
 *   :::
 *   Optional on every question: sec=<n> (the teaching section it tests, counting teaching sections from 1)
 *   and kind=detail (a question on a specific named fact, condition or exception from the lesson).
 */
(function (root) {
  const SPECIAL = {
    'objectives': 'objectives', 'prerequisites': 'prerequisites', 'common mistakes': 'mistakes',
    'exam technique': 'examTechnique', 'board notes': 'boardNotes', 'summary': 'summary',
    'connections': 'connections', 'sources': 'sources', 'retrieval': 'retrieval', 'questions': 'questions'
  };

  function splitParts(body) {
    // "--- name" lines split a block into named parts; the first part is "main"
    const parts = { main: [] }; let cur = 'main';
    for (const line of body.split('\n')) {
      const m = line.match(/^---\s*([a-z]+)\s*$/i);
      if (m) { cur = m[1].toLowerCase(); parts[cur] = []; } else parts[cur].push(line);
    }
    for (const k in parts) parts[k] = parts[k].join('\n').trim();
    return parts;
  }
  function attrs(s) {
    const o = {};
    for (const m of s.matchAll(/(\w+)=("[^"]*"|\S+)/g)) o[m[1]] = m[2].replace(/^"|"$/g, '');
    return o;
  }
  function bullets(text) {
    const out = []; let cur = null;
    for (const line of text.split('\n')) {
      const m = line.match(/^\s*[-*]\s+(.*)$/);
      if (m && !/^\s{2,}/.test(line)) { if (cur !== null) out.push(cur.trim()); cur = m[1]; }
      else if (cur !== null && line.trim()) cur += '\n' + line.trim();
      else if (cur !== null && !line.trim()) cur += '\n';
    }
    if (cur !== null) out.push(cur.trim());
    return out.filter(Boolean);
  }

  function parseQuestion(head, body, errors) {
    const [type, ...rest] = head.trim().split(/\s+/);
    const a = attrs(rest.join(' '));
    const d = (rest.find(x => /^d[123]$/.test(x)) || 'd1').slice(1);
    const p = splitParts(body);
    const q = { type, id: a.id, difficulty: +d, explanation: p.explanation || '', sec: a.sec ? +a.sec : 0, kind: a.kind || 'general' };
    if (!q.id) errors.push('question without id: ' + body.slice(0, 60));
    if (type === 'mcq') {
      const lines = p.main.split('\n'), opts = [], prompt = [];
      let answer = -1;
      for (const l of lines) {
        const m = l.match(/^\s*-\s*\[( |x|X)\]\s?(.*)$/);
        if (m) { if (m[1].toLowerCase() === 'x') { if (answer >= 0) errors.push(q.id + ': more than one correct option'); answer = opts.length; } opts.push(m[2]); }
        else if (opts.length && l.trim()) opts[opts.length - 1] += '\n' + l.trim();
        else if (!opts.length) prompt.push(l);
      }
      Object.assign(q, { prompt: prompt.join('\n').trim(), options: opts, answer });
      if (opts.length < 2) errors.push(q.id + ': mcq needs at least 2 options');
      if (answer < 0) errors.push(q.id + ': mcq has no [x] option');
    } else if (type === 'numeric') {
      Object.assign(q, { prompt: p.main, answer: +a.answer, tolerance: a.tol != null ? +a.tol : undefined });
      if (!isFinite(q.answer)) errors.push(q.id + ': numeric needs answer=');
    } else if (type === 'written') {
      Object.assign(q, { prompt: p.main, marks: +(a.marks || 1), markScheme: bullets(p.markscheme || ''), modelAnswer: p.model || '' });
      if (!q.markScheme.length) errors.push(q.id + ': written needs a --- markscheme with bullet points');
    } else errors.push('unknown question type: ' + type);
    if (!q.prompt) errors.push((q.id || '?') + ': empty prompt');
    return q;
  }

  function parse(text) {
    const errors = [];
    text = String(text).replace(/\r\n/g, '\n');
    const meta = {};
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (fm) { for (const l of fm[1].split('\n')) { const m = l.match(/^(\w+):\s*(.*)$/); if (m) meta[m[1]] = m[2].trim(); } text = text.slice(fm[0].length); }
    else errors.push('missing front matter');
    const L = { id: meta.id, title: meta.title, version: +(meta.version || 1), updated: meta.updated, minutes: +(meta.minutes || 0),
      objectives: [], prerequisites: [], sections: [], workedExamples: [], stretch: [], mistakes: [], examTechnique: [],
      boardNotes: [], summary: [], connections: [], sources: [], retrieval: [], questions: [], visuals: [] };

    // pull out ::: blocks first, leaving placeholders, so headings inside blocks are safe
    const blocks = [];
    text = text.replace(/^:::[ \t]*(.+)\n(?:([\s\S]*?)\n)??:::[ \t]*$/gm, (m, head, body = '') => { blocks.push({ head, body }); return '\u0000B' + (blocks.length - 1) + '\u0000'; });

    // split by level-1 headings
    // '#' lines inside fenced code (Python comments) are not headings
    text = text.replace(/^```[\s\S]*?^```/gm, m => m.replace(/^#/gm, '\u0002#'));
    const chunks = text.split(/^# (.+)$/m).map(c => c.replace(/\u0002/g, ''));
    for (let i = 1; i < chunks.length; i += 2) {
      const heading = chunks[i].trim(), body = chunks[i + 1] || '';
      const key = SPECIAL[heading.toLowerCase()];
      // handle blocks inside this chunk
      const local = [];
      const plain = body.replace(/\u0000B(\d+)\u0000/g, (m, n) => { local.push(blocks[+n]); return '\u0000E' + (local.length - 1) + '\u0000'; });
      for (const b of local) {
        const [kind, ...rest] = b.head.trim().split(/\s+/);
        const restStr = rest.join(' ');
        if (kind === 'q') L.questions.push(parseQuestion(restStr, b.body, errors));
        else if (kind === 'viz') {
          const [left, caption] = restStr.split('|').map(x => x && x.trim());
          const [vk, ...va] = (left || '').split(/\s+/);
          b.viz = L.visuals.length;
          L.visuals.push({ kind: vk, attrs: attrs(va.join(' ')), caption: caption || '', body: b.body, sec: key ? 0 : L.sections.length + 1 });
        }
        else if (kind === 'example' || kind === 'stretch') {
          const [left, title] = restStr.split('|').map(s => s && s.trim());
          const d = ((left || '').match(/d([123])/) || [0, kind === 'stretch' ? 3 : 2])[1];
          const p = splitParts(b.body);
          const item = { title: title || '', difficulty: +d, question: p.main, solution: p.solution || '' };
          if (!item.solution) errors.push('example without --- solution: ' + (title || p.main.slice(0, 40)));
          (kind === 'example' ? L.workedExamples : L.stretch).push(item);
        }
      }
      if (key === 'questions') continue;
      if (key === 'retrieval') {
        let cur = null;
        for (const l of plain.split('\n')) {
          const q = l.match(/^Q:\s*(.*)$/), a = l.match(/^A:\s*(.*)$/);
          if (q) { cur = { q: q[1], a: '' }; L.retrieval.push(cur); } else if (a && cur) cur.a = a[1]; else if (cur && l.trim()) cur.a += (cur.a ? '\n' : '') + l.trim();
        }
        continue;
      }
      const cleaned = plain.replace(/\u0000E(\d+)\u0000/g, (m, n) => (local[+n].viz !== undefined ? '\n\n[[viz:' + local[+n].viz + ']]\n\n' : '')).trim();
      if (key) { L[key] = bullets(cleaned); continue; }
      if (cleaned) L.sections.push({ heading, body: cleaned });
    }
    const words = (L.sections.map(s => s.body).join(' ') + ' ' + L.workedExamples.map(w => w.question + ' ' + w.solution).join(' ') + ' ' + L.stretch.map(w => w.question + ' ' + w.solution).join(' ')).split(/\s+/).filter(Boolean).length;
    L.words = words;
    if (!L.id) errors.push('missing id');
    if (!L.title) errors.push('missing title');
    const ids = new Set();
    for (const q of L.questions) { if (q.id && ids.has(q.id)) errors.push('duplicate question id ' + q.id); ids.add(q.id); }
    return { lesson: L, errors };
  }

  /* Project file: front matter (id, title, kind: mini|major, subject: maths|cs|ds, track, topics: comma-separated
   * topic ids, hours, github: yes|no, updated) then level-1 sections. Required sections are listed in PROJECT_SECTIONS.
   * "How you will be critiqued" holds the rubric: one bullet per criterion, "Criterion name: what excellent looks like". */
  const PROJECT_SECTIONS = ['Scenario', 'Requirements', 'Deliverables', 'How you will be critiqued', 'Questions a reviewer will ask'];
  function parseProject(text) {
    const errors = [];
    text = String(text).replace(/\r\n/g, '\n');
    const meta = {};
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (fm) { for (const l of fm[1].split('\n')) { const m = l.match(/^(\w+):\s*(.*)$/); if (m) meta[m[1]] = m[2].trim(); } text = text.slice(fm[0].length); }
    else errors.push('missing front matter');
    const P = { id: meta.id, title: meta.title, kind: meta.kind, subject: meta.subject, track: meta.track, hours: +(meta.hours || 0),
      github: /^(yes|true)$/i.test(meta.github || ''), updated: meta.updated,
      topics: (meta.topics || '').split(',').map(s => s.trim()).filter(Boolean), sections: [], rubric: [] };
    // '#' lines inside fenced code (Python comments) are not headings
    text = text.replace(/^```[\s\S]*?^```/gm, m => m.replace(/^#/gm, '\u0002#'));
    const chunks = text.split(/^# (.+)$/m).map(c => c.replace(/\u0002/g, ''));
    for (let i = 1; i < chunks.length; i += 2) {
      const heading = chunks[i].trim(), body = (chunks[i + 1] || '').trim();
      P.sections.push({ heading, body });
      if (heading.toLowerCase() === 'how you will be critiqued') P.rubric = bullets(body).map(b => { const k = b.indexOf(':'); return k > 0 ? { name: b.slice(0, k).replace(/\*\*/g, '').trim(), excellent: b.slice(k + 1).trim() } : { name: b, excellent: '' }; });
    }
    if (!P.id) errors.push('missing id'); if (!P.title) errors.push('missing title');
    if (!['mini', 'major'].includes(P.kind)) errors.push('kind must be mini or major');
    if (!['maths', 'cs', 'ds'].includes(P.subject)) errors.push('subject must be maths, cs or ds');
    for (const s of PROJECT_SECTIONS) if (!P.sections.find(x => x.heading.toLowerCase() === s.toLowerCase())) errors.push('missing section: ' + s);
    if (P.rubric.length < 4) errors.push('rubric needs at least 4 criteria');
    if (!P.topics.length) errors.push('list at least one topic id in topics:');
    return { project: P, errors };
  }

  const api = { parse, parseProject, PROJECT_SECTIONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LessonParser = api;
})(typeof window !== 'undefined' ? window : globalThis);
