// Builds www/content from content/lessons and checks every lesson.
//   node tools/content.mjs            build + check (format errors fail)
//   node tools/content.mjs --strict   also fail on depth below the lesson standard
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { parse, parseProject } = require('../www/lesson.js');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'content/lessons'), out = path.join(root, 'www/content');
const strict = process.argv.includes('--strict');
const cur = JSON.parse(fs.readFileSync(path.join(root, 'www/curriculum.json'), 'utf8'));
const topicIds = new Set(cur.tracks.flatMap(t => t.units.flatMap(u => u.topics.map(x => x.id))));
const STANDARD = { words: 5000, examples: 4, questions: 20, retrieval: 8, written: 3, detail: 6 };

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const index = {}; let failed = 0, warned = 0;
for (const f of fs.readdirSync(src).filter(f => f.endsWith('.md')).sort()) {
  const text = fs.readFileSync(path.join(src, f), 'utf8');
  const { lesson: L, errors } = parse(text);
  if (L.id && !topicIds.has(L.id)) errors.push('id is not in curriculum.json: ' + L.id);
  if (L.id && f !== L.id + '.md') errors.push('file name must be <id>.md');
  const depth = [];
  if (L.words < STANDARD.words) depth.push(`${L.words} words (standard ${STANDARD.words}+)`);
  if (L.workedExamples.length < STANDARD.examples) depth.push(`${L.workedExamples.length} worked examples (standard ${STANDARD.examples}+)`);
  if (L.questions.length < STANDARD.questions) depth.push(`${L.questions.length} questions (standard ${STANDARD.questions}+)`);
  if (L.retrieval.length < STANDARD.retrieval) depth.push(`${L.retrieval.length} retrieval cards (standard ${STANDARD.retrieval}+)`);
  if (L.questions.filter(q => q.type === 'written').length < STANDARD.written) depth.push(`fewer than ${STANDARD.written} written questions`);
  const untagged = L.questions.filter(q => !q.sec).length;
  if (untagged) depth.push(`${untagged} questions without sec=`);
  const covered = new Set(L.questions.map(q => q.sec));
  const missing = L.sections.map((s, i) => i + 1).filter(n => !covered.has(n));
  if (missing.length) depth.push(`teaching sections with no question: ${missing.join(', ')}`);
  for (const q of L.questions) if (q.sec > L.sections.length) errors.push(`${q.id}: sec=${q.sec} but there are only ${L.sections.length} teaching sections`);
  const detail = L.questions.filter(q => q.kind === 'detail').length;
  if (detail < STANDARD.detail) depth.push(`${detail} detail questions (standard ${STANDARD.detail}+)`);
  if (errors.length) { failed++; console.error(`✗ ${f}\n  - ${errors.join('\n  - ')}`); continue; }
  if (depth.length) { (strict ? failed++ : warned++); console[strict ? 'error' : 'warn'](`${strict ? '✗' : '!'} ${f}: below standard: ${depth.join('; ')}`); if (strict) continue; }
  fs.copyFileSync(path.join(src, f), path.join(out, f));
  index[L.id] = { title: L.title, version: L.version, updated: L.updated, minutes: L.minutes, words: L.words, questions: L.questions.length };
  console.log(`✓ ${f}: ${L.words} words, ${L.workedExamples.length} examples, ${L.questions.length} questions`);
}
fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify(index, null, 1));
// projects
const psrc = path.join(root, 'content/projects'), pout = path.join(out, 'projects'), pindex = {};
fs.mkdirSync(pout, { recursive: true });
const trackIds = new Set(cur.tracks.map(t => t.id));
for (const f of (fs.existsSync(psrc) ? fs.readdirSync(psrc) : []).filter(f => f.endsWith('.md')).sort()) {
  const { project: P, errors } = parseProject(fs.readFileSync(path.join(psrc, f), 'utf8'));
  for (const t of P.topics) if (!topicIds.has(t)) errors.push('unknown topic id ' + t);
  if (P.track && !trackIds.has(P.track)) errors.push('unknown track ' + P.track);
  if (P.id && f !== P.id + '.md') errors.push('file name must be <id>.md');
  const words = P.sections.map(s => s.body).join(' ').split(/\s+/).length;
  if (words < (P.kind === 'major' ? 900 : 450)) (strict ? errors : []).push(`${words} words (standard ${P.kind === 'major' ? 900 : 450}+)`);
  if (errors.length) { failed++; console.error(`✗ project ${f}\n  - ${errors.join('\n  - ')}`); continue; }
  fs.copyFileSync(path.join(psrc, f), path.join(pout, f));
  pindex[P.id] = { title: P.title, kind: P.kind, subject: P.subject, track: P.track, topics: P.topics, hours: P.hours, github: P.github };
  console.log(`✓ project ${f}: ${P.kind}, ${words} words, ${P.rubric.length} criteria`);
}
fs.writeFileSync(path.join(pout, 'index.json'), JSON.stringify(pindex, null, 1));
// writing queue: priority list first, then tracks interleaved one topic at a time
const pri = JSON.parse(fs.readFileSync(path.join(root, 'content/priority.json'), 'utf8')).first || [];
const tracks = cur.tracks.map(t => t.units.flatMap(u => u.topics.map(x => x.id)));
const order = [...pri];
for (let i = 0; i < Math.max(...tracks.map(t => t.length)); i++) for (const t of tracks) if (t[i]) order.push(t[i]);
const queue = [...new Set(order)].filter(id => topicIds.has(id) && !index[id]);
fs.writeFileSync(path.join(out, 'queue.json'), JSON.stringify(queue));
if (process.argv.includes('--next')) console.log('NEXT: ' + queue.slice(0, +process.argv[process.argv.indexOf('--next') + 1] || 5).join(' '));
console.log(`\n${Object.keys(index).length} lessons built, ${warned} below standard, ${failed} failed.`);
if (failed) process.exit(1);
