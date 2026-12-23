// Checks chapter data: code files exist, problems have judge data, quizzes/exams are well-formed.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
let bad = 0; const err = m => { bad++; console.log('ERR', m); };
for (const lang of ['bn', 'en']) {
  global.window = global; global.LANG = lang; global.L = (b, e) => lang === 'en' ? e : b;
  global.CH = []; global.Q = (q, o, a, e) => ({ q, o, a, e });
  { const h = fs.readFileSync(path.join(R, 'index.html'), 'utf8'); eval(h.slice(h.indexOf('window.B ='), h.indexOf('function arrowD'))); }
  eval(fs.readFileSync(path.join(R, 'ch', 'scenes.js'), 'utf8'));
  for (let i = 0; i < 10; i++) { const f = path.join(R, 'ch', 'c' + i + '.js'); if (fs.existsSync(f)) eval(fs.readFileSync(f, 'utf8')); }
  global.window.JT = {}; eval(fs.readFileSync(path.join(R, 'gen', 'judge.js'), 'utf8'));
  const ids = new Set(), pids = new Set(), files = new Set(fs.readdirSync(path.join(R, 'ex')));
  const labs = fs.readFileSync(path.join(R, 'labs.js'), 'utf8');
  const walk = (c, bs) => (bs || []).forEach(b => {
    if (b.code && !files.has(b.code)) err(c.id + ': missing code ' + b.code);
    if (b.lab && !labs.includes('LABS.' + b.lab + ' =')) err(c.id + ': missing lab ' + b.lab);
    if ('scene' in b && !b.scene) err(c.id + ': missing scene');
    if (b.scene) { const n = b.scene.code.split('\n').length; b.scene.frames.forEach(f => { if (f.line >= n) err(c.id + ': scene line ' + f.line + ' >= ' + n); }); }
    if (b.tabs) b.tabs.forEach(t => walk(c, t[1]));
    for (const k of ['p', 'tip', 'warn', 'deep']) if (b[k] !== undefined && typeof b[k] !== 'string') err(c.id + ': non-string ' + k);
  });
  const qcheck = (c, q, w) => { if (!q || typeof q.q !== 'string' || !Array.isArray(q.o) || q.o.length < 2 || !(q.a >= 0 && q.a < q.o.length) || typeof q.e !== 'string') err(c.id + ' ' + w + ' bad question: ' + JSON.stringify(q).slice(0, 120)); else if (new Set(q.o).size !== q.o.length) err(c.id + ' ' + w + ' duplicate options: ' + q.q.slice(0, 60)); };
  CH.forEach(c => {
    if (ids.has(c.id)) err('dup chapter ' + c.id); ids.add(c.id);
    for (const k of ['t', 'kid', 'en']) if (!c[k]) err(c.id + ': missing ' + k);
    walk(c, c.b);
    if (c.prac && c.prac.sol && !files.has(c.prac.sol)) err(c.id + ': missing prac sol ' + c.prac.sol);
    (c.quiz || []).forEach((q, i) => qcheck(c, q, 'quiz' + i));
    if (!c.quiz || c.quiz.length < 5) err(c.id + ': quiz < 5');
    if (!c.exam) err(c.id + ': no exam'); else [1, 2, 3].forEach(l => { if (!c.exam[l] || c.exam[l].length !== 5) err(c.id + ': exam level ' + l + ' needs 5'); (c.exam[l] || []).forEach((q, i) => qcheck(c, q, 'exam' + l + '.' + i)); });
    (c.probs || []).forEach(p => {
      if (pids.has(p.id)) err('dup problem ' + p.id); pids.add(p.id);
      if (!window.JT[p.id]) err(c.id + ': no judge data for ' + p.id);
      else if (window.JT[p.id].t.length < (p.samples || 2)) err(p.id + ': fewer tests than samples');
      for (const k of ['t', 's', 'outp']) if (!p[k]) err(p.id + ': missing ' + k);
      if (![1, 2, 3].includes(p.lv)) err(p.id + ': bad level');
    });
    if (c.probs && c.probs.length) [1, 2, 3].forEach(l => { if (!c.probs.some(p => p.lv === l)) err(c.id + ': no level ' + l + ' problem'); });
  });
  Object.keys(window.JT).forEach(k => { if (!pids.has(k)) err('judge data without problem: ' + k); });
  const scan = (o, where) => { if (typeof o === 'string') { if (lang === 'en' && /[\u0980-\u09FF]/.test(o) && !/UTF-8/.test(o)) err('Bangla in English mode at ' + where + ': ' + o.slice(0, 80)); if (/<(stdio|string|math|stdlib|ctype|limits|stdbool|time|stdint)\.h>/.test(o)) err('unescaped header at ' + where + ': ' + o.slice(0, 60)); } else if (o && typeof o === 'object') for (const k in o) if ((k !== 'code' && k !== 'term') || typeof o[k] !== 'string') scan(o[k], where + '.' + k); };
  CH.forEach(c => scan(c, c.id));
  if (lang === 'en') console.log('chapters', CH.length, 'problems', pids.size, 'quiz', CH.reduce((n, c) => n + (c.quiz || []).length, 0), 'exam MCQ', CH.reduce((n, c) => n + (c.exam ? 15 : 0), 0));
}
console.log(bad ? bad + ' problems' : 'all good');
process.exit(bad ? 1 : 0);
