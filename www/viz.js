/* Visual aids and interactive illustrations for lessons. Shared by the app (browser) and the tools (Node, for checking).
 *
 * In a lesson, inside a teaching section:
 *
 *   ::: viz <kind> key=value ... | Caption shown under the figure
 *   body lines (depend on the kind)
 *   :::
 *
 * Kinds (see LESSON_GUIDE.md for full examples):
 *   plot          y = expr lines (up to 4) and "param a = 1 [-3, 3]" sliders. attrs x=-5:5 y=-5:5
 *   numberline    "A: x > 2" condition lines (1 to 3) and a draggable x. With two conditions it checks A => B.
 *                 attrs from=-6 to=6 int=yes|no
 *   venn          "A: label", "B: label", optional "C: label"; "subset: A in B"; "check: A and not B" (shade-to-answer)
 *   truthtable    attrs vars=p,q[,r] quiz=yes|no; body lines are columns, e.g. "p -> q"
 *   matrix        2x2 transformation with sliders. attrs a=1 b=0 c=0 d=1
 *   distribution  attrs dist=normal|binomial|poisson plus parameters (mu sigma | n p | lambda) and a, b for the shaded range
 *   sort          attrs algo=bubble|insertion|selection|merge|quick data=5,2,9,1,6
 *   graph         body edges "A-B" or "A-B 4" (weight); attrs algo=bfs|dfs|dijkstra start=A directed=yes|no
 *   kmeans        attrs k=3 clusters=3 n=120 seed=7
 *   regression    attrs points="1,2 2,3 3,5" ; tap to add points, see the least-squares line, r and R²
 *   steps         body parts split by "--- step"; Markdown and LaTeX in each; Back and Next
 *   svg           body is an SVG drawing (sanitised)
 */
(function (root) {
  // ---------------- expressions: arithmetic, comparisons and logic ----------------
  const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, exp: Math.exp, ln: Math.log, log: Math.log10,
    sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, sign: Math.sign };
  const CONST = { pi: Math.PI, e: Math.E };
  function tokens(s) {
    const out = []; const re = /\s*(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+|[A-Za-z_][A-Za-z_0-9]*|<->|<=>|->|=>|<=|>=|!=|==|[-+*/^(),<>=!~&|¬∧∨→↔%])/gy;
    let m, i = 0; s = String(s);
    while (i < s.length) { re.lastIndex = i; m = re.exec(s); if (!m) { if (/^\s*$/.test(s.slice(i))) break; throw new Error('cannot read "' + s.slice(i, i + 8) + '"'); } out.push(m[1]); i = re.lastIndex; }
    return out;
  }
  // precedence climbing; returns a function of an environment object
  function compile(src) {
    const t = tokens(src); let p = 0;
    const peek = () => t[p], next = () => t[p++];
    const WORD = { and: '&', or: '|', not: '!', implies: '->', iff: '<->', xor: 'xor' };
    const norm = x => ({ '∧': '&', '∨': '|', '¬': '!', '~': '!', '→': '->', '=>': '->', '↔': '<->', '<=>': '<->', '==': '=' })[x] || WORD[x] || x;
    const BIN = { '<->': [1, 'r'], '->': [2, 'r'], '|': [3], 'xor': [3], '&': [4], '<': [5], '>': [5], '<=': [5], '>=': [5], '=': [5], '!=': [5], '+': [6], '-': [6], '*': [7], '/': [7], '%': [7], '^': [9, 'r'] };
    function primary() {
      let k = norm(next());
      if (k === undefined) throw new Error('expression ends too early');
      if (k === '(') { const v = expr(0); if (next() !== ')') throw new Error('missing )'); return v; }
      if (k === '-') { const v = expr(8); return e => -v(e); }
      if (k === '+') return expr(8);
      if (k === '!') { const v = expr(4.5); return e => (v(e) ? 0 : 1); }
      if (/^[\d.]/.test(k)) { const n = +k; return () => n; }
      if (/^[A-Za-z_]/.test(k)) {
        if (FN[k] && t[p] === '(') { next(); const a = expr(0); if (next() !== ')') throw new Error('missing ) after ' + k); const f = FN[k]; return e => f(a(e)); }
        if (k in CONST) { const c = CONST[k]; return () => c; }
        if (k === 'T' || k === 'true') return () => 1; if (k === 'F' || k === 'false') return () => 0;
        return e => { if (!(k in e)) throw new Error('unknown name ' + k); return e[k]; };
      }
      throw new Error('unexpected ' + k);
    }
    function expr(min) {
      let l = primary();
      for (;;) {
        const op = norm(peek()); const b = BIN[op];
        if (!b || b[0] < min) break;
        next();
        const r = expr(b[1] === 'r' ? b[0] : b[0] + 0.01), L = l;
        l = ({ '+': e => L(e) + r(e), '-': e => L(e) - r(e), '*': e => L(e) * r(e), '/': e => L(e) / r(e), '%': e => L(e) % r(e), '^': e => Math.pow(L(e), r(e)),
          '<': e => +(L(e) < r(e)), '>': e => +(L(e) > r(e)), '<=': e => +(L(e) <= r(e) + 1e-9), '>=': e => +(L(e) >= r(e) - 1e-9), '=': e => +(Math.abs(L(e) - r(e)) < 1e-9), '!=': e => +(Math.abs(L(e) - r(e)) >= 1e-9),
          '&': e => +(!!L(e) && !!r(e)), '|': e => +(!!L(e) || !!r(e)), 'xor': e => +(!!L(e) !== !!r(e)), '->': e => +(!L(e) || !!r(e)), '<->': e => +(!!L(e) === !!r(e)) })[op];
      }
      return l;
    }
    const f = expr(0);
    if (p < t.length) throw new Error('unexpected ' + t[p]);
    return f;
  }
  const attrs = s => { const o = {}; for (const m of String(s).matchAll(/(\w+)=("[^"]*"|\S+)/g)) o[m[1]] = m[2].replace(/^"|"$/g, ''); return o; };
  const lines = b => String(b || '').split('\n').map(l => l.trim()).filter(Boolean);
  const range = (s, d) => { const m = String(s || '').match(/^(-?[\d.]+):(-?[\d.]+)$/); return m ? [+m[1], +m[2]] : d; };
  function parsePlot(body) {
    const curves = [], params = [];
    for (const l of lines(body)) {
      let m;
      if ((m = l.match(/^param\s+([A-Za-z_]\w*)\s*=\s*(-?[\d.]+)\s*\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]$/))) params.push({ name: m[1], v: +m[2], lo: +m[3], hi: +m[4] });
      else if ((m = l.match(/^([A-Za-z]\w*(?:\(x\))?)\s*=\s*(.+)$/))) curves.push({ label: m[1], src: m[2], f: compile(m[2]) });
      else throw new Error('plot line not understood: ' + l);
    }
    if (!curves.length) throw new Error('plot needs at least one "y = ..." line');
    return { curves: curves.slice(0, 4), params };
  }
  function parseConds(body) {
    const out = [];
    for (const l of lines(body)) { const m = l.match(/^([A-Z])\s*:\s*(.+)$/); if (!m) throw new Error('condition line must look like "A: x > 2": ' + l); out.push({ name: m[1], src: m[2], f: compile(m[2]) }); }
    if (!out.length || out.length > 3) throw new Error('numberline needs 1 to 3 conditions');
    return out;
  }
  function parseVenn(body) {
    const V = { sets: [], subset: null, check: null, presets: [] };
    for (const l of lines(body)) {
      let m;
      if ((m = l.match(/^([ABC])\s*:\s*(.+)$/))) V.sets.push({ name: m[1], label: m[2] });
      else if ((m = l.match(/^subset\s*:\s*([ABC])\s+in\s+([ABC])$/i))) V.subset = [m[1], m[2]];
      else if ((m = l.match(/^check\s*:\s*(.+)$/i))) { V.check = m[1]; compile(m[1]); }
      else if ((m = l.match(/^preset\s*:\s*([^|]+)\|\s*(.+)$/i))) { compile(m[1]); V.presets.push({ src: m[1].trim(), label: m[2].trim() }); }
      else throw new Error('venn line not understood: ' + l);
    }
    if (V.sets.length < 2) throw new Error('venn needs A and B');
    return V;
  }
  function parseGraph(body, a) {
    const E = [], N = [];
    for (const l of lines(body)) {
      const m = l.match(/^(\w+)\s*-\s*(\w+)(?:\s+(\d+(?:\.\d+)?))?$/); if (!m) throw new Error('edge must look like "A-B" or "A-B 4": ' + l);
      E.push([m[1], m[2], m[3] ? +m[3] : 1]); for (const x of [m[1], m[2]]) if (!N.includes(x)) N.push(x);
    }
    if (!E.length) throw new Error('graph needs edges');
    if (a.start && !N.includes(a.start)) throw new Error('start node ' + a.start + ' is not in the graph');
    return { E, N };
  }
  const KINDS = {
    plot: (a, b) => parsePlot(b), numberline: (a, b) => parseConds(b), venn: (a, b) => parseVenn(b),
    truthtable: (a, b) => { const vs = (a.vars || 'p,q').split(','); if (!lines(b).length) throw new Error('truthtable needs at least one column'); const env = Object.fromEntries(vs.map(v => [v, 1])); for (const l of lines(b)) compile(l)(env); },
    matrix: () => {}, distribution: a => { if (!['normal', 'binomial', 'poisson'].includes(a.dist || 'normal')) throw new Error('dist must be normal, binomial or poisson'); },
    sort: a => { if (!['bubble', 'insertion', 'selection', 'merge', 'quick'].includes(a.algo || 'bubble')) throw new Error('unknown sort ' + a.algo); },
    graph: (a, b) => { if (!['bfs', 'dfs', 'dijkstra'].includes(a.algo || 'bfs')) throw new Error('algo must be bfs, dfs or dijkstra'); parseGraph(b, a); },
    kmeans: () => {}, regression: () => {},
    steps: (a, b) => { if (String(b).split(/^---\s*step\s*$/m).length < 2) throw new Error('steps needs at least two parts split by "--- step"'); },
    svg: (a, b) => { if (!/^\s*<svg[\s>]/i.test(b)) throw new Error('svg body must start with <svg'); }
  };
  const INTERACTIVE = new Set(Object.keys(KINDS).filter(k => k !== 'svg'));
  function check(kind, a, body) { if (!KINDS[kind]) return 'unknown visual kind "' + kind + '"'; try { KINDS[kind](a, body); return null; } catch (e) { return kind + ': ' + e.message; } }

  const api = { compile, check, attrs, KINDS: Object.keys(KINDS), INTERACTIVE };
  if (typeof document === 'undefined') { if (typeof module === 'object') module.exports = api; else root.Viz = api; return; }

  // ---------------- browser rendering ----------------
  const NS = 'http://www.w3.org/2000/svg';
  const range0 = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);
  const el = (tag, at = {}, kids = []) => { const n = document.createElement(tag); for (const k in at) k === 'text' ? (n.textContent = at[k]) : n.setAttribute(k, at[k]); for (const c of kids) n.append(c); return n; };
  const sv = (tag, at = {}) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); return n; };
  const fmt = (x, d = 3) => (Number.isFinite(x) ? (+x.toFixed(d)).toString() : '—');
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || '#888';
  const COL = ['var(--a1)', 'var(--a2)', 'var(--a3)', 'var(--a4)'];
  function svgBox(w, h) { return sv('svg', { viewBox: `0 0 ${w} ${h}`, class: 'vz-svg', role: 'img' }); }
  function slider(label, v, lo, hi, step, on) {
    const out = el('output', { text: fmt(v) }), inp = el('input', { type: 'range', min: lo, max: hi, step, value: v, 'aria-label': label });
    inp.addEventListener('input', () => { out.textContent = fmt(+inp.value); on(+inp.value); });
    return el('label', { class: 'vz-slider' }, [el('span', { text: label }), inp, out]);
  }
  const btn = (t, on, cls = '') => { const b = el('button', { type: 'button', text: t, class: cls }); b.addEventListener('click', on); return b; };
  function rng(seed) { let s = (+seed || 1) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const gauss = r => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  // axes helper for x/y plots in a w×h box
  function axes(g, X, Y, w, h, pad) {
    const sx = x => pad + (x - X[0]) / (X[1] - X[0]) * (w - 2 * pad), sy = y => h - pad - (y - Y[0]) / (Y[1] - Y[0]) * (h - 2 * pad);
    const tick = (lo, hi) => { const span = hi - lo, raw = span / 8, p10 = Math.pow(10, Math.floor(Math.log10(raw))); return [1, 2, 5, 10].map(k => k * p10).find(k => k >= raw); };
    const tx = tick(...X), ty = tick(...Y);
    for (let x = Math.ceil(X[0] / tx) * tx; x <= X[1] + 1e-9; x += tx) { g.append(sv('line', { x1: sx(x), x2: sx(x), y1: pad, y2: h - pad, class: 'vz-grid' })); if (Math.abs(x) > 1e-9) { const t = sv('text', { x: sx(x), y: Math.min(h - pad + 14, Math.max(pad + 12, sy(0) + 14)), class: 'vz-tick', 'text-anchor': 'middle' }); t.textContent = fmt(x, 2); g.append(t); } }
    for (let y = Math.ceil(Y[0] / ty) * ty; y <= Y[1] + 1e-9; y += ty) { g.append(sv('line', { y1: sy(y), y2: sy(y), x1: pad, x2: w - pad, class: 'vz-grid' })); if (Math.abs(y) > 1e-9) { const t = sv('text', { y: sy(y) + 4, x: Math.max(pad + 2, Math.min(w - pad - 2, sx(0) - 5)), class: 'vz-tick', 'text-anchor': 'end' }); t.textContent = fmt(y, 2); g.append(t); } }
    if (X[0] <= 0 && X[1] >= 0) g.append(sv('line', { x1: sx(0), x2: sx(0), y1: pad, y2: h - pad, class: 'vz-axis' }));
    if (Y[0] <= 0 && Y[1] >= 0) g.append(sv('line', { y1: sy(0), y2: sy(0), x1: pad, x2: w - pad, class: 'vz-axis' }));
    return { sx, sy };
  }

  const R = {};
  R.plot = (box, a, body) => {
    const P = parsePlot(body), X = range(a.x, [-5, 5]), Y = range(a.y, [-5, 5]), env = Object.fromEntries(P.params.map(p => [p.name, p.v]));
    const W = 560, H = 340, svg = svgBox(W, H), read = el('div', { class: 'vz-read small' });
    function draw() {
      svg.replaceChildren(); const { sx, sy } = axes(svg, X, Y, W, H, 26);
      P.curves.forEach((c, i) => {
        let d = '', pen = false;
        for (let k = 0; k <= 400; k++) { const x = X[0] + (X[1] - X[0]) * k / 400; let y; try { y = c.f({ ...env, x }); } catch { y = NaN; }
          if (!Number.isFinite(y) || y < Y[0] - (Y[1] - Y[0]) || y > Y[1] + (Y[1] - Y[0])) { pen = false; continue; }
          d += (pen ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1); pen = true; }
        svg.append(sv('path', { d, class: 'vz-curve', style: 'stroke:' + COL[i] }));
      });
      read.replaceChildren(...P.curves.map((c, i) => el('span', { class: 'vz-key', style: '--k:' + COL[i] }, [document.createTextNode(c.label + ' = ' + c.src)])));
    }
    box.append(svg, read, ...P.params.map(p => slider(p.name, p.v, p.lo, p.hi, (p.hi - p.lo) / 100, v => { env[p.name] = v; draw(); })));
    draw();
  };
  R.numberline = (box, a, body) => {
    const C = parseConds(body), lo = +(a.from ?? -6), hi = +(a.to ?? 6), isInt = a.int !== 'no';
    let x = +(a.x ?? (isInt ? Math.round((lo + hi) / 2) : (lo + hi) / 2));
    const W = 560, H = 60 + 26 * C.length, pad = 24, svg = svgBox(W, H), read = el('div', { class: 'vz-read' });
    const sx = v => pad + (v - lo) / (hi - lo) * (W - 2 * pad);
    function draw() {
      svg.replaceChildren();
      C.forEach((c, i) => {
        const y = 14 + i * 26; let start = null;
        const lab = sv('text', { x: 2, y: y + 4, class: 'vz-tick' }); lab.textContent = c.name; svg.append(lab);
        if (isInt) for (let v = Math.ceil(lo); v <= hi; v++) { let ok; try { ok = c.f({ x: v }); } catch { ok = 0; } svg.append(sv('circle', { cx: sx(v), cy: y, r: 4, style: ok ? 'fill:' + COL[i] : 'fill:none;stroke:var(--line)' })); }
        else for (let k = 0; k <= 560; k++) { const v = lo + (hi - lo) * k / 560; let ok; try { ok = c.f({ x: v }); } catch { ok = 0; }
          if (ok && start === null) start = v; if ((!ok || k === 560) && start !== null) { svg.append(sv('line', { x1: sx(start), x2: sx(ok ? v : v - (hi - lo) / 560), y1: y, y2: y, class: 'vz-band', style: 'stroke:' + COL[i] })); start = null; } }
      });
      const ya = H - 28; svg.append(sv('line', { x1: pad, x2: W - pad, y1: ya, y2: ya, class: 'vz-axis' }));
      for (let v = Math.ceil(lo); v <= hi; v++) { svg.append(sv('line', { x1: sx(v), x2: sx(v), y1: ya - 4, y2: ya + 4, class: 'vz-axis' })); const t = sv('text', { x: sx(v), y: ya + 18, class: 'vz-tick', 'text-anchor': 'middle' }); t.textContent = v; svg.append(t); }
      svg.append(sv('line', { x1: sx(x), x2: sx(x), y1: 4, y2: ya, class: 'vz-cursor' }));
      const knob = sv('circle', { cx: sx(x), cy: ya, r: 9, class: 'vz-knob' }); svg.append(knob);
      const vals = C.map(c => { try { return !!c.f({ x }); } catch { return false; } });
      const parts = [el('b', { text: 'x = ' + fmt(x, 2) }), ...C.map((c, i) => el('span', { class: 'vz-key', style: '--k:' + COL[i] }, [document.createTextNode(`${c.name}: ${c.src} is ${vals[i] ? 'true' : 'false'}`)]))];
      if (C.length >= 2) { const imp = !vals[0] || vals[1]; parts.push(el('span', { class: 'vz-verdict ' + (imp ? 'ok' : 'bad'), text: imp ? `${C[0].name} ⇒ ${C[1].name} holds at this x` : `Counterexample: ${C[0].name} is true and ${C[1].name} is false` })); }
      read.replaceChildren(...parts);
    }
    const toX = ev => { const r = svg.getBoundingClientRect(); let v = lo + ((ev.clientX - r.left) / r.width * W - pad) / (W - 2 * pad) * (hi - lo); v = Math.max(lo, Math.min(hi, v)); return isInt ? Math.round(v) : Math.round(v * 100) / 100; };
    let drag = false;
    svg.addEventListener('pointerdown', ev => { drag = true; x = toX(ev); draw(); try { svg.setPointerCapture(ev.pointerId); } catch {} });
    svg.addEventListener('pointermove', ev => { if (drag) { x = toX(ev); draw(); } });
    svg.addEventListener('pointerup', () => { drag = false; });
    const nudge = d => { x = Math.max(lo, Math.min(hi, +(x + d).toFixed(2))); draw(); };
    box.append(svg, el('div', { class: 'vz-row' }, [btn('◀', () => nudge(isInt ? -1 : -0.1)), btn('▶', () => nudge(isInt ? 1 : 0.1)), el('span', { class: 'mute small', text: 'Drag the point or use the arrows.' })]), read);
    draw();
  };
  R.venn = (box, a, body) => {
    const V = parseVenn(body), three = V.sets.length >= 3, W = 520, H = three ? 340 : 260;
    const cv = el('canvas', { width: W * 2, height: H * 2, class: 'vz-canvas', 'aria-label': 'Venn diagram' }), ctx = cv.getContext('2d');
    let circles;
    if (V.subset) { const [inner, outer] = V.subset; circles = { [outer]: [W / 2, H / 2, 115], [inner]: [W / 2 - 20, H / 2 + 10, 58] }; const other = V.sets.map(s => s.name).find(n => n !== inner && n !== outer); if (other) circles[other] = [W / 2 + 95, H / 2 - 30, 60]; }
    else circles = three ? { A: [W / 2 - 60, 125, 95], B: [W / 2 + 60, 125, 95], C: [W / 2, 220, 95] } : { A: [W / 2 - 62, H / 2, 100], B: [W / 2 + 62, H / 2, 100] };
    const names = V.sets.map(s => s.name), sel = new Set(), nb = names.length, circ = names.map(n => circles[n]);
    const regionAt = (x, y) => { let c = 0; for (let i = 0; i < nb; i++) { const [cx, cy, r] = circ[i]; if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) c |= 1 << (nb - 1 - i); } return c; };
    const regions = range0(0, 1 << nb), bit = (c, n) => (c >> (nb - 1 - names.indexOf(n))) & 1;
    const envOf = c => Object.fromEntries(names.map(n => [n, bit(c, n)]));
    const read = el('div', { class: 'vz-read' });
    function draw() {
      const img = ctx.createImageData(W * 2, H * 2), shade = css('--a1'), probe = document.createElement('canvas').getContext('2d');
      probe.fillStyle = shade; probe.fillRect(0, 0, 1, 1); const [r0, g0, b0] = probe.getImageData(0, 0, 1, 1).data;
      for (let py = 0; py < H * 2; py++) for (let px = 0; px < W * 2; px++) { const c = regionAt(px / 2, py / 2); if (sel.has(c)) { const k = (py * W * 2 + px) * 4; img.data[k] = r0; img.data[k + 1] = g0; img.data[k + 2] = b0; img.data[k + 3] = 110; } }
      ctx.putImageData(img, 0, 0); ctx.save(); ctx.scale(2, 2);
      ctx.strokeStyle = css('--ink'); ctx.lineWidth = 2; ctx.strokeRect(6, 6, W - 12, H - 12);
      ctx.font = '600 15px system-ui,sans-serif'; ctx.fillStyle = css('--ink');
      const gx = circ.reduce((t, c) => t + c[0], 0) / nb, gy = circ.reduce((t, c) => t + c[1], 0) / nb;
      for (const s of V.sets) { const [cx, cy, r] = circles[s.name]; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
        let dx = cx - gx, dy = cy - gy, len = Math.hypot(dx, dy); if (len < 25 || (V.subset && s.name === V.subset[1])) { dx = -1; dy = -1; len = Math.SQRT2; }
        ctx.fillText(s.name, cx + dx / len * r * 0.78 - 5, cy + dy / len * r * 0.78 + 5); }
      ctx.font = '13px system-ui,sans-serif'; ctx.fillStyle = css('--mute'); ctx.fillText('U', 14, 24); ctx.restore();
    }
    const say = (t, cls = '') => read.replaceChildren(el('span', { class: 'vz-verdict ' + cls, text: t }));
    cv.addEventListener('click', ev => { const r = cv.getBoundingClientRect(); const c = regionAt((ev.clientX - r.left) / r.width * W, (ev.clientY - r.top) / r.height * H); sel.has(c) ? sel.delete(c) : sel.add(c); draw(); read.replaceChildren(); });
    const legend = el('div', { class: 'small vz-legend' }, V.sets.map(s => el('div', {}, [el('b', { text: s.name + ': ' }), document.createTextNode(s.label)])));
    const row = el('div', { class: 'vz-row' }, [btn('Clear', () => { sel.clear(); draw(); read.replaceChildren(); })]);
    for (const p of V.presets) row.append(btn(p.label, () => { const f = compile(p.src); sel.clear(); for (const c of regions) if (f(envOf(c))) sel.add(c); draw(); say('Shaded: ' + p.src); }));
    if (V.check) { const f = compile(V.check); row.prepend(btn('Check my shading', () => { const want = new Set(regions.filter(c => f(envOf(c)) && (!V.subset || !(bit(c, V.subset[0]) && !bit(c, V.subset[1]))))); const ok = want.size === sel.size && [...want].every(c => sel.has(c)); say(ok ? 'Correct.' : 'Not yet: compare with the condition and try again.', ok ? 'ok' : 'bad'); }, 'primary')); }
    box.append(cv, legend, el('p', { class: 'mute small', text: V.check ? 'Tap regions to shade the set described, then check.' : 'Tap regions to shade or unshade them.' }), row, read);
    draw();
  };
  R.truthtable = (box, a, body) => {
    const vs = (a.vars || 'p,q').split(',').map(s => s.trim()), cols = lines(body).map(src => ({ src, f: compile(src) })), quiz = a.quiz === 'yes';
    const rows = []; for (let m = 0; m < 1 << vs.length; m++) rows.push(Object.fromEntries(vs.map((v, i) => [v, (m >> (vs.length - 1 - i)) & 1 ? 0 : 1])));
    const tb = el('table', { class: 'vz-tt' }), head = el('tr', {}, [...vs, ...cols.map(c => c.src)].map(h => el('th', { text: h })));
    tb.append(head); const cells = [];
    for (const r of rows) {
      const tr = el('tr', {}, vs.map(v => el('td', { text: r[v] ? 'T' : 'F' })));
      cols.forEach(c => { const want = c.f(r) ? 'T' : 'F'; if (quiz) { const b = btn('?', () => { b.textContent = b.textContent === 'T' ? 'F' : 'T'; b.className = 'vz-cell'; }, 'vz-cell'); cells.push([b, want]); tr.append(el('td', {}, [b])); } else tr.append(el('td', { text: want, class: want === 'T' ? 'vz-t' : 'vz-f' })); });
      tb.append(tr);
    }
    box.append(el('div', { class: 'vz-scroll' }, [tb]));
    if (quiz) { const read = el('div', { class: 'vz-read' }); box.append(el('div', { class: 'vz-row' }, [btn('Check', () => { let right = 0; for (const [b, w] of cells) { const ok = b.textContent === w; right += ok; b.className = 'vz-cell ' + (ok ? 'ok' : 'bad'); } read.replaceChildren(el('span', { class: 'vz-verdict ' + (right === cells.length ? 'ok' : 'bad'), text: `${right} of ${cells.length} correct` })); }, 'primary'), btn('Show answers', () => { for (const [b, w] of cells) { b.textContent = w; b.className = 'vz-cell'; } })]), read); }
  };
  R.matrix = (box, a) => {
    const M = { a: +(a.a ?? 1), b: +(a.b ?? 0), c: +(a.c ?? 0), d: +(a.d ?? 1) }, W = 420, H = 420, svg = svgBox(W, H), read = el('div', { class: 'vz-read small' });
    const L = 4, s = v => W / 2 + v / L * (W / 2 - 10), t = v => H / 2 - v / L * (H / 2 - 10), map = (x, y) => [M.a * x + M.b * y, M.c * x + M.d * y];
    function draw() {
      svg.replaceChildren();
      for (let k = -L; k <= L; k++) { svg.append(sv('line', { x1: s(k), x2: s(k), y1: t(-L), y2: t(L), class: 'vz-grid' }), sv('line', { y1: t(k), y2: t(k), x1: s(-L), x2: s(L), class: 'vz-grid' })); }
      for (let k = -8; k <= 8; k++) { const [x1, y1] = map(k, -8), [x2, y2] = map(k, 8), [x3, y3] = map(-8, k), [x4, y4] = map(8, k);
        svg.append(sv('line', { x1: s(x1), y1: t(y1), x2: s(x2), y2: t(y2), class: 'vz-tgrid' }), sv('line', { x1: s(x3), y1: t(y3), x2: s(x4), y2: t(y4), class: 'vz-tgrid' })); }
      const sq = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => map(x, y)).map(([x, y]) => s(x) + ',' + t(y)).join(' ');
      svg.append(sv('polygon', { points: sq, class: 'vz-square' }));
      const det = M.a * M.d - M.b * M.c, tr = M.a + M.d, disc = tr * tr - 4 * det;
      if (disc >= 0) for (const lam of [(tr + Math.sqrt(disc)) / 2, (tr - Math.sqrt(disc)) / 2]) {
        let vx = M.b, vy = lam - M.a; if (Math.abs(vx) + Math.abs(vy) < 1e-9) { vx = lam - M.d; vy = M.c; } if (Math.abs(vx) + Math.abs(vy) < 1e-9) { vx = 1; vy = 0; }
        const n = Math.hypot(vx, vy); svg.append(sv('line', { x1: s(-6 * vx / n), y1: t(-6 * vy / n), x2: s(6 * vx / n), y2: t(6 * vy / n), class: 'vz-eig' }));
      }
      const arrow = (x, y, col) => svg.append(sv('line', { x1: s(0), y1: t(0), x2: s(x), y2: t(y), class: 'vz-vec', style: 'stroke:' + col }), sv('circle', { cx: s(x), cy: t(y), r: 5, style: 'fill:' + col }));
      arrow(M.a, M.c, COL[0]); arrow(M.b, M.d, COL[1]);
      read.replaceChildren(el('span', { class: 'vz-key', style: '--k:' + COL[0], text: `î → (${fmt(M.a, 2)}, ${fmt(M.c, 2)})` }), el('span', { class: 'vz-key', style: '--k:' + COL[1], text: `ĵ → (${fmt(M.b, 2)}, ${fmt(M.d, 2)})` }),
        el('span', { text: `det = ${fmt(det, 3)} (area scale${det < 0 ? ', orientation flipped' : ''})` }), el('span', { text: disc >= 0 ? `eigenvalues ${fmt((tr + Math.sqrt(disc)) / 2, 3)}, ${fmt((tr - Math.sqrt(disc)) / 2, 3)} (dashed lines stay on themselves)` : 'no real eigenvalues (a rotation part)' }));
    }
    box.append(svg, el('div', { class: 'vz-grid2' }, ['a', 'b', 'c', 'd'].map(k => slider(k, M[k], -3, 3, 0.05, v => { M[k] = v; draw(); }))), read);
    draw();
  };
  function erf(x) { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); }
  R.distribution = (box, a) => {
    const dist = a.dist || 'normal', P = dist === 'normal' ? { mu: +(a.mu ?? 0), sigma: +(a.sigma ?? 1) } : dist === 'binomial' ? { n: +(a.n ?? 10), p: +(a.p ?? 0.5) } : { lambda: +(a.lambda ?? 3) };
    let lo = +(a.a ?? (dist === 'normal' ? -1 : 2)), hi = +(a.b ?? (dist === 'normal' ? 1 : 5));
    const W = 560, H = 300, svg = svgBox(W, H), read = el('div', { class: 'vz-read' });
    const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }, C = (n, k) => fact(n) / (fact(k) * fact(n - k));
    function draw() {
      svg.replaceChildren();
      if (dist === 'normal') {
        const X = [P.mu - 4 * P.sigma, P.mu + 4 * P.sigma], pdf = x => Math.exp(-((x - P.mu) ** 2) / (2 * P.sigma ** 2)) / (P.sigma * Math.sqrt(2 * Math.PI)), Y = [0, pdf(P.mu) * 1.15];
        const { sx, sy } = axes(svg, X, Y, W, H, 26); let d = '', sh = `M${sx(Math.max(lo, X[0]))} ${sy(0)}`;
        for (let k = 0; k <= 300; k++) { const x = X[0] + (X[1] - X[0]) * k / 300; d += (k ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(pdf(x)).toFixed(1); if (x >= lo && x <= hi) sh += `L${sx(x).toFixed(1)} ${sy(pdf(x)).toFixed(1)}`; }
        sh += `L${sx(Math.min(hi, X[1]))} ${sy(0)}Z`; svg.append(sv('path', { d: sh, class: 'vz-area' }), sv('path', { d, class: 'vz-curve', style: 'stroke:var(--a2)' }));
        const cdf = x => 0.5 * (1 + erf((x - P.mu) / (P.sigma * Math.SQRT2)));
        read.replaceChildren(el('b', { text: `P(${fmt(lo, 2)} ≤ X ≤ ${fmt(hi, 2)}) ≈ ${fmt(Math.max(0, cdf(hi) - cdf(lo)), 4)}` }), el('span', { class: 'mute', text: ` for X ~ N(${fmt(P.mu, 2)}, ${fmt(P.sigma, 2)}²)` }));
      } else {
        const N = dist === 'binomial' ? P.n : Math.max(10, Math.ceil(P.lambda + 4 * Math.sqrt(P.lambda))), pmf = k => dist === 'binomial' ? C(P.n, k) * P.p ** k * (1 - P.p) ** (P.n - k) : Math.exp(-P.lambda) * P.lambda ** k / fact(k);
        const ps = Array.from({ length: N + 1 }, (_, k) => pmf(k)), Y = [0, Math.max(...ps) * 1.15], { sx, sy } = axes(svg, [-0.5, N + 0.5], Y, W, H, 26), bw = Math.max(2, (sx(1) - sx(0)) * 0.7);
        let tot = 0; ps.forEach((p, k) => { const on = k >= lo && k <= hi; if (on) tot += p; svg.append(sv('rect', { x: sx(k) - bw / 2, y: sy(p), width: bw, height: sy(0) - sy(p), class: on ? 'vz-bar on' : 'vz-bar' })); });
        read.replaceChildren(el('b', { text: `P(${Math.ceil(lo)} ≤ X ≤ ${Math.floor(hi)}) = ${fmt(tot, 4)}` }), el('span', { class: 'mute', text: dist === 'binomial' ? ` for X ~ B(${P.n}, ${fmt(P.p, 2)})` : ` for X ~ Po(${fmt(P.lambda, 2)})` }));
      }
    }
    const sl = dist === 'normal' ? [slider('μ', P.mu, -3, 3, 0.1, v => { P.mu = v; draw(); }), slider('σ', P.sigma, 0.2, 3, 0.05, v => { P.sigma = v; draw(); }), slider('a', lo, -6, 6, 0.05, v => { lo = v; draw(); }), slider('b', hi, -6, 6, 0.05, v => { hi = v; draw(); })]
      : dist === 'binomial' ? [slider('n', P.n, 1, 40, 1, v => { P.n = v; draw(); }), slider('p', P.p, 0, 1, 0.01, v => { P.p = v; draw(); }), slider('from', lo, 0, 40, 1, v => { lo = v; draw(); }), slider('to', hi, 0, 40, 1, v => { hi = v; draw(); })]
      : [slider('λ', P.lambda, 0.2, 15, 0.1, v => { P.lambda = v; draw(); }), slider('from', lo, 0, 30, 1, v => { lo = v; draw(); }), slider('to', hi, 0, 30, 1, v => { hi = v; draw(); })];
    box.append(svg, read, el('div', { class: 'vz-grid2' }, sl)); draw();
  };
  // frames for a stepper: arrays of {arr, hi: [i, j], done: Set, note}
  function sortFrames(algo, data) {
    const A = data.slice(), F = [], snap = (hi, note, done = []) => F.push({ arr: A.slice(), hi, note, done: new Set(done) }); let cmp = 0;
    snap([], 'Start');
    if (algo === 'bubble') { for (let i = 0; i < A.length; i++) { for (let j = 0; j < A.length - 1 - i; j++) { cmp++; const sw = A[j] > A[j + 1]; snap([j, j + 1], `Compare ${A[j]} and ${A[j + 1]}${sw ? ': swap' : ''}`, range0(A.length - i, A.length)); if (sw) { [A[j], A[j + 1]] = [A[j + 1], A[j]]; snap([j, j + 1], 'Swapped', range0(A.length - i, A.length)); } } } }
    else if (algo === 'insertion') { for (let i = 1; i < A.length; i++) { let j = i; snap([i], `Insert ${A[i]} into the sorted part`); while (j > 0) { cmp++; if (A[j - 1] > A[j]) { [A[j - 1], A[j]] = [A[j], A[j - 1]]; snap([j - 1, j], 'Shift left'); j--; } else { snap([j - 1, j], 'In place'); break; } } } }
    else if (algo === 'selection') { for (let i = 0; i < A.length; i++) { let m = i; for (let j = i + 1; j < A.length; j++) { cmp++; snap([m, j], `Smallest so far ${A[m]}; compare with ${A[j]}`, range0(0, i)); if (A[j] < A[m]) m = j; } [A[i], A[m]] = [A[m], A[i]]; snap([i, m], `Put ${A[i]} at position ${i + 1}`, range0(0, i + 1)); } }
    else if (algo === 'merge') { (function ms(l, r) { if (r - l < 2) return; const m = (l + r) >> 1; ms(l, m); ms(m, r); const L = A.slice(l, m), Rr = A.slice(m, r); let i = 0, j = 0, k = l; while (i < L.length || j < Rr.length) { if (j >= Rr.length || (i < L.length && L[i] <= Rr[j])) A[k++] = L[i++]; else A[k++] = Rr[j++]; cmp++; } snap(range0(l, r), `Merge positions ${l + 1}–${r}`); })(0, A.length); }
    else { (function qs(l, r) { if (l >= r) return; const pv = A[r]; let i = l; snap([r], `Pivot ${pv}`); for (let j = l; j < r; j++) { cmp++; if (A[j] < pv) { [A[i], A[j]] = [A[j], A[i]]; snap([i, j], `${A[i]} < ${pv}: move left`); i++; } } [A[i], A[r]] = [A[r], A[i]]; snap([i], `Pivot ${pv} in its final place`); qs(l, i - 1); qs(i + 1, r); })(0, A.length - 1); }
    snap([], `Sorted after ${cmp} comparisons`, range0(0, A.length));
    return F;
  }
  function stepper(box, frames, drawFrame) {
    let i = 0, timer = null; const note = el('div', { class: 'vz-read' }), count = el('span', { class: 'mute small' });
    const show = () => { drawFrame(frames[i]); note.textContent = frames[i].note; count.textContent = `step ${i + 1} of ${frames.length}`; };
    const stop = () => { clearInterval(timer); timer = null; play.textContent = 'Play'; };
    const play = btn('Play', () => { if (timer) return stop(); if (i >= frames.length - 1) i = 0; play.textContent = 'Pause'; timer = setInterval(() => { if (i >= frames.length - 1) return stop(); i++; show(); }, 650); });
    box.append(note, el('div', { class: 'vz-row' }, [btn('⟲', () => { stop(); i = 0; show(); }), btn('◀', () => { stop(); i = Math.max(0, i - 1); show(); }), btn('▶', () => { stop(); i = Math.min(frames.length - 1, i + 1); show(); }, 'primary'), play, count]));
    show();
  }
  R.sort = (box, a) => {
    const data = String(a.data || '5,2,9,1,6,3,8').split(',').map(Number).slice(0, 16), frames = sortFrames(a.algo || 'bubble', data), mx = Math.max(...data);
    const W = 560, H = 200, svg = svgBox(W, H), bw = (W - 20) / data.length; box.append(svg);
    stepper(box, frames, f => { svg.replaceChildren(); f.arr.forEach((v, k) => { const h = 20 + (H - 50) * v / mx, x = 10 + k * bw; svg.append(sv('rect', { x: x + 3, y: H - 22 - h, width: bw - 6, height: h, rx: 4, class: f.hi.includes(k) ? 'vz-bar hi' : f.done.has(k) ? 'vz-bar on' : 'vz-bar' })); const t = sv('text', { x: x + bw / 2, y: H - 6, class: 'vz-tick', 'text-anchor': 'middle' }); t.textContent = v; svg.append(t); }); });
  };
  R.graph = (box, a, body) => {
    const { E, N } = parseGraph(body, a), algo = a.algo || 'bfs', directed = a.directed === 'yes', start = a.start || N[0], weighted = E.some(e => e[2] !== 1) || algo === 'dijkstra';
    const adj = Object.fromEntries(N.map(n => [n, []])); for (const [u, v, w] of E) { adj[u].push([v, w]); if (!directed) adj[v].push([u, w]); } for (const n of N) adj[n].sort((x, y) => (x[0] < y[0] ? -1 : 1));
    const F = [], seen = new Set(), dist = {};
    if (algo === 'dijkstra') { for (const n of N) dist[n] = Infinity; dist[start] = 0; const done = new Set(); F.push({ cur: null, done: new Set(), front: [start], dist: { ...dist }, note: `Distance to ${start} is 0; every other node starts at ∞` });
      for (;;) { let u = null; for (const n of N) if (!done.has(n) && dist[n] < Infinity && (u === null || dist[n] < dist[u])) u = n; if (u === null) break; done.add(u); const upd = [];
        for (const [v, w] of adj[u]) if (!done.has(v) && dist[u] + w < dist[v]) { dist[v] = dist[u] + w; upd.push(`${v} → ${dist[v]}`); }
        F.push({ cur: u, done: new Set(done), front: N.filter(n => !done.has(n) && dist[n] < Infinity), dist: { ...dist }, note: `Settle ${u} (distance ${dist[u]})${upd.length ? '; update ' + upd.join(', ') : ''}` }); } }
    else { const front = [start]; seen.add(start); const order = []; F.push({ cur: null, done: new Set(), front: [...front], note: `Start at ${start}. ${algo === 'bfs' ? 'Queue' : 'Stack'}: ${start}` });
      while (front.length) { const u = algo === 'bfs' ? front.shift() : front.pop(); order.push(u); const added = [];
        const nb = adj[u].map(x => x[0]); for (const v of algo === 'bfs' ? nb : nb.slice().reverse()) if (!seen.has(v)) { seen.add(v); front.push(v); added.push(v); }
        F.push({ cur: u, done: new Set(order), front: [...front], note: `Visit ${u}${added.length ? '; add ' + added.join(', ') : ''}. ${algo === 'bfs' ? 'Queue' : 'Stack'}: ${front.join(', ') || 'empty'}. Order so far: ${order.join(' ')}` }); } }
    const W = 520, H = 360, svg = svgBox(W, H), pos = {}; N.forEach((n, i) => { const t = -Math.PI / 2 + 2 * Math.PI * i / N.length; pos[n] = [W / 2 + 150 * Math.cos(t), H / 2 + 140 * Math.sin(t)]; });
    box.append(svg);
    stepper(box, F, f => { svg.replaceChildren();
      for (const [u, v, w] of E) { const [x1, y1] = pos[u], [x2, y2] = pos[v]; svg.append(sv('line', { x1, y1, x2, y2, class: 'vz-edge' })); if (weighted) { const t = sv('text', { x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 5, class: 'vz-tick', 'text-anchor': 'middle' }); t.textContent = w; svg.append(t); } if (directed) svg.append(sv('circle', { cx: x1 + (x2 - x1) * 0.8, cy: y1 + (y2 - y1) * 0.8, r: 4, class: 'vz-arrowhead' })); }
      for (const n of N) { const [x, y] = pos[n], cls = n === f.cur ? 'vz-node cur' : f.done.has(n) ? 'vz-node done' : f.front.includes(n) ? 'vz-node front' : 'vz-node'; svg.append(sv('circle', { cx: x, cy: y, r: 20, class: cls })); const t = sv('text', { x, y: y + 5, class: 'vz-nlab', 'text-anchor': 'middle' }); t.textContent = n; svg.append(t);
        if (f.dist) { const d = sv('text', { x, y: y - 26, class: 'vz-tick', 'text-anchor': 'middle' }); d.textContent = f.dist[n] === Infinity ? '∞' : f.dist[n]; svg.append(d); } } });
    box.append(el('p', { class: 'mute small', text: 'Dark: being visited. Green: finished. Outlined: waiting in the ' + (algo === 'dijkstra' ? 'frontier' : algo === 'bfs' ? 'queue' : 'stack') + '.' }));
  };
  R.kmeans = (box, a) => {
    let k = +(a.k ?? 3), seed = +(a.seed ?? 7); const nC = +(a.clusters ?? 3), n = +(a.n ?? 120), W = 520, H = 360, svg = svgBox(W, H), read = el('div', { class: 'vz-read' });
    let pts, cent, lab, phase, iter;
    function reset(newData) { const r = rng(seed); if (newData || !pts) { const centres = Array.from({ length: nC }, () => [60 + r() * (W - 120), 60 + r() * (H - 120)]); pts = Array.from({ length: n }, (_, i) => { const c = centres[i % nC]; return [c[0] + gauss(r) * 34, c[1] + gauss(r) * 34]; }); }
      const r2 = rng(seed * 31 + k); cent = Array.from({ length: k }, () => pts[Math.floor(r2() * pts.length)].slice()); lab = pts.map(() => -1); phase = 'assign'; iter = 0; draw('Random starting centres. Press Step: points join their nearest centre.'); }
    function draw(note) { svg.replaceChildren(); pts.forEach((p, i) => svg.append(sv('circle', { cx: p[0], cy: p[1], r: 4, style: lab[i] < 0 ? 'fill:var(--mute)' : 'fill:' + COL[lab[i] % 4] + (lab[i] >= 4 ? ';opacity:.5' : '') })));
      cent.forEach((c, j) => svg.append(sv('rect', { x: c[0] - 8, y: c[1] - 8, width: 16, height: 16, transform: `rotate(45 ${c[0]} ${c[1]})`, class: 'vz-centre', style: 'fill:' + COL[j % 4] })));
      const sse = lab[0] < 0 ? null : pts.reduce((s, p, i) => s + (p[0] - cent[lab[i]][0]) ** 2 + (p[1] - cent[lab[i]][1]) ** 2, 0);
      read.replaceChildren(el('span', { text: note }), el('span', { class: 'mute', text: `iteration ${iter}` + (sse === null ? '' : ` · within-cluster sum of squares ${Math.round(sse / 100)}`) })); }
    function step() { if (phase === 'assign') { let ch = 0; pts.forEach((p, i) => { let b = 0, bd = Infinity; cent.forEach((c, j) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2; if (d < bd) { bd = d; b = j; } }); if (lab[i] !== b) ch++; lab[i] = b; }); phase = 'update'; iter++; draw(ch ? `${ch} points changed cluster. Next: move each centre to the mean of its points.` : 'No point changed cluster: converged.'); }
      else { cent = cent.map((c, j) => { const m = pts.filter((_, i) => lab[i] === j); return m.length ? [m.reduce((s, p) => s + p[0], 0) / m.length, m.reduce((s, p) => s + p[1], 0) / m.length] : c; }); phase = 'assign'; draw('Centres moved to their cluster means. Next: reassign points.'); } }
    box.append(svg, read, el('div', { class: 'vz-row' }, [btn('Step', step, 'primary'), btn('New start', () => { seed++; reset(false); }), btn('New data', () => { seed += 101; reset(true); })]), slider('k', k, 1, 6, 1, v => { k = v; reset(false); }));
    reset(true);
  };
  R.regression = (box, a) => {
    let pts = String(a.points || '1,2 2,2.5 3,4 4,4.2 5,5.5 6,6.1').trim().split(/\s+/).map(s => s.split(',').map(Number)).filter(p => p.length === 2 && p.every(Number.isFinite));
    const X = range(a.x, [0, 10]), Y = range(a.y, [0, 10]), W = 520, H = 340, svg = svgBox(W, H), read = el('div', { class: 'vz-read' }); let showRes = true;
    function draw() { svg.replaceChildren(); const { sx, sy } = axes(svg, X, Y, W, H, 26); const n = pts.length;
      if (n >= 2) { const mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n, sxx = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0), sxy = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0), syy = pts.reduce((s, p) => s + (p[1] - my) ** 2, 0);
        const b = sxx ? sxy / sxx : 0, c = my - b * mx, r = sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
        if (showRes) for (const p of pts) svg.append(sv('line', { x1: sx(p[0]), x2: sx(p[0]), y1: sy(p[1]), y2: sy(b * p[0] + c), class: 'vz-res' }));
        svg.append(sv('line', { x1: sx(X[0]), x2: sx(X[1]), y1: sy(b * X[0] + c), y2: sy(b * X[1] + c), class: 'vz-curve', style: 'stroke:var(--a2)' }));
        read.replaceChildren(el('b', { text: `ŷ = ${fmt(b, 3)}x ${c < 0 ? '−' : '+'} ${fmt(Math.abs(c), 3)}` }), el('span', { text: `r = ${fmt(r, 3)}, R² = ${fmt(r * r, 3)}, n = ${n}` })); }
      else read.replaceChildren(el('span', { text: 'Add at least two points.' }));
      for (const p of pts) svg.append(sv('circle', { cx: sx(p[0]), cy: sy(p[1]), r: 6, class: 'vz-pt' })); }
    svg.addEventListener('click', ev => { const r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * W, py = (ev.clientY - r.top) / r.height * H;
      const x = X[0] + (px - 26) / (W - 52) * (X[1] - X[0]), y = Y[0] + (H - 26 - py) / (H - 52) * (Y[1] - Y[0]); if (x < X[0] || x > X[1] || y < Y[0] || y > Y[1]) return; pts.push([+x.toFixed(2), +y.toFixed(2)]); draw(); });
    box.append(svg, read, el('div', { class: 'vz-row' }, [btn('Undo', () => { pts.pop(); draw(); }), btn('Clear', () => { pts = []; draw(); }), btn('Residuals on/off', () => { showRes = !showRes; draw(); }), el('span', { class: 'mute small', text: 'Tap to add a point. Try one far-off point and watch the line move.' })]));
    draw();
  };
  R.steps = (box, a, body, md) => {
    const parts = String(body).split(/^---\s*step\s*$/m).map(s => s.trim()).filter(Boolean), view = el('div', { class: 'vz-step' }); box.append(view);
    stepper(box, parts.map((p, i) => ({ p, note: '' })), f => { view.innerHTML = md(f.p); if (root.typesetEl) root.typesetEl(view); });
  };
  R.svg = (box, a, body) => { const clean = root.DOMPurify ? DOMPurify.sanitize(body, { USE_PROFILES: { svg: true, svgFilters: true } }) : ''; const d = el('div', { class: 'vz-static' }); d.innerHTML = clean; box.append(d); };

  api.mount = function (fig, v, md) {
    fig.replaceChildren(); fig.className = 'viz';
    const box = el('div', { class: 'vz-box' }); fig.append(box);
    try { R[v.kind](box, v.attrs, v.body, md || (s => s)); } catch (e) { box.replaceChildren(el('p', { class: 'mute small', text: 'This illustration could not be drawn: ' + e.message })); }
    if (v.caption) { const c = el('figcaption', { class: 'small mute' }); if (md) c.innerHTML = md(v.caption).replace(/^<p>|<\/p>\s*$/g, ''); else c.textContent = v.caption; fig.append(c); }
  };
  root.Viz = api;
})(typeof window !== 'undefined' ? window : globalThis);
