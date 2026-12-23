/* ======================= সমস্যা (অনলাইন জাজ) আর পরীক্ষা / Problems (online judge) and exams =======================
   #problems            সব সমস্যার তালিকা (স্তর, অধ্যায়, অবস্থা দিয়ে ছাঁকা)
   #p/<id>              একটি সমস্যা: বিবরণ, নমুনা, এডিটর, চালান, জমা দিন
   #exams               সব পরীক্ষা (প্রতি অধ্যায়ে শুরু / মাঝারি / কঠিন)
   #exam/<ch>/<lv>      সময় বাঁধা পরীক্ষা: ৫টি MCQ + ১টি কোডিং সমস্যা (জাজে যাচাই) */
{
const $ = id => document.getElementById(id);
const view = () => $('view');
const JT = window.JT || {};
const LVN = ['', L('শুরু', 'Beginner'), L('মাঝারি', 'Medium'), L('কঠিন', 'Hard')];
const LVC = ['', 'l1', 'l2', 'l3'];
const TIME = [0, 12, 18, 25];                        // মিনিট
const MCQ_PTS = 10, CODE_PTS = 50;
const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const K_SOLVED = 'c-bn-solved', K_TRIES = 'c-bn-tries', K_EXAM = 'c-bn-exam', K_RUN = 'c-bn-examrun';
const plain = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function allProbs() { const out = []; CH.forEach(c => (c.probs || []).forEach(p => { if (!p.ch) { p.ch = c.id; } out.push(p); })); return out; }
const probById = id => allProbs().find(p => p.id === id);
const solved = () => get(K_SOLVED, {});
const solvedCount = () => Object.keys(solved()).filter(id => probById(id)).length;
const tries = id => (get(K_TRIES, {})[id] || 0);
const examProb = (c, lv) => { const l = (c.probs || []).filter(p => p.lv === lv); return l.find(p => p.ex) || l[l.length - 1] || null; };
const testsOf = p => (JT[p.id] && JT[p.id].t) || [];
const nTests = p => testsOf(p).length + ((JT[p.id] && JT[p.id].b) || 0);
const solOf = p => { const s = JT[p.id] && JT[p.id].s; return s ? (LANG === 'en' ? s[1] : s[0]) : null; };
const fmtT = s => { s = Math.max(0, Math.round(s)); return bn(String(Math.floor(s / 60)).padStart(2, '0')) + ':' + bn(String(s % 60).padStart(2, '0')); };
const STARTER = () => L('// ইনপুট পড়ুন, হিসাব করুন, শুধু চাওয়া আউটপুট প্রিন্ট করুন।\n// "Enter a number" জাতীয় লেখা প্রিন্ট করবেন না: জাজ শুধু উত্তর মেলায়।\n', '// Read the input, compute, print only the required output.\n// Do not print prompts like "Enter a number": the judge compares only the answer.\n') +
  '#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}';
const levelChip = lv => '<span class="lvc ' + LVC[lv] + '">' + LVN[lv] + '</span>';
const statusOf = id => solved()[id] ? 'ok' : tries(id) ? 'tried' : '';

/* ---------------- অধ্যায়ের শেষে: সমস্যা আর পরীক্ষার তালিকা ---------------- */
function chapterBlock(c) {
  let h = '';
  if (c.probs && c.probs.length) {
    h += '<section class="jz"><h2 id="judge">⚖ ' + L('অনুশীলন: অনলাইন জাজে সমস্যা', 'Practice: online judge problems') + '</h2><p>' +
      L('প্রতিটি সমস্যায় কোড লিখে <b>জমা দিন</b>: জাজ আসল gcc-তে অনেকগুলো লুকানো টেস্ট চালিয়ে মিলিয়ে দেখবে। ভুল হলে কোন টেস্টে, কেন, আর কীভাবে ঠিক করবেন তা দেখাবে।', 'Write code for each problem and press <b>Submit</b>: the judge runs many hidden tests on the real gcc. If something is wrong, it shows which test, why, and how to fix it.') + '</p>' +
      '<div class="plist">' + c.probs.map(probRow).join('') + '</div></section>';
  }
  if (c.exam) {
    const best = get(K_EXAM, {});
    h += '<section class="jz"><h2 id="exams">⏱ ' + L('এই অধ্যায়ের পরীক্ষা', 'Exams for this chapter') + '</h2><p>' +
      L('তিন স্তরের পরীক্ষা। প্রতিটিতে ৫টি বহুনির্বাচনী প্রশ্ন' , 'Three levels. Each has 5 multiple-choice questions') + (c.probs && c.probs.length ? L(' আর ১টি কোডিং সমস্যা (জাজে স্বয়ংক্রিয় যাচাই)', ' and 1 coding problem (auto-judged)') : '') + L('। সময় শেষ হলে বা "শেষ করুন" চাপলে নম্বর আর প্রতিটি ভুলের ব্যাখ্যা দেখাবে।', '. When time runs out or you press "Finish", you get your score and an explanation of every mistake.') + '</p>' +
      '<div class="ecards">' + [1, 2, 3].filter(lv => c.exam[lv]).map(lv => examCard(c, lv, best[c.id + '-' + lv])).join('') + '</div></section>';
  }
  return h;
}
function probRow(p) {
  const s = statusOf(p.id);
  return '<a class="prow ' + s + '" href="#p/' + p.id + '"><span class="pst">' + (s === 'ok' ? '✓' : s === 'tried' ? '•' : '') + '</span><span class="ptl">' + p.t + '</span>' + levelChip(p.lv) + (p.ex ? '<span class="pex" title="' + L('এই স্তরের পরীক্ষায় আসে', 'Appears in this level\'s exam') + '">⏱</span>' : '') + '</a>';
}
function examCard(c, lv, b) {
  const run = get(K_RUN, null), live = run && run.key === c.id + '-' + lv && !run.done;
  const n = (c.exam[lv] || []).length, hasP = !!examProb(c, lv);
  return '<a class="ecard ' + LVC[lv] + '" href="#exam/' + c.id + '/' + lv + '"><em>' + LVN[lv] + '</em><b>' + bn(TIME[lv]) + L(' মিনিট', ' min') + '</b><span>' + bn(n) + ' MCQ' + (hasP ? ' + ' + L('১টি কোড', '1 code') : '') + '</span>' +
    '<i>' + (live ? L('চলছে… ফিরে যান →', 'In progress… resume →') : b ? L('সেরা: ', 'Best: ') + bn(b.best) + '%' : L('এখনো দেওয়া হয়নি', 'Not taken yet')) + '</i></a>';
}
function wireChapter() {}

/* ---------------- সব সমস্যার তালিকা ---------------- */
function problemsPage(param) {
  const q = new URLSearchParams(param || '');
  let lv = +q.get('lv') || 0, stf = q.get('st') || '', chf = q.get('ch') || '';
  const all = allProbs();
  view().innerHTML = '<section class="wrap jpage"><p class="pgKick">' + L('অনলাইন জাজ', 'Online judge') + '</p><h1>' + L('অনুশীলনের সমস্যা', 'Practice problems') + '</h1>' +
    '<p>' + L('প্রতিটি বিষয়ের জন্য শুরু, মাঝারি আর কঠিন স্তরের সমস্যা। কোড জমা দিলে জাজ লুকানো টেস্টে চালায় আর প্রতিটি টেস্টের ফল (AC, WA, CE, RE, TLE) দেখায়। ভুল হলে কারণসহ ব্যাখ্যা পাবেন।', 'Beginner, medium and hard problems for every topic. When you submit, the judge runs hidden tests and shows each test\'s result (AC, WA, CE, RE, TLE). If something is wrong, you get an explanation of why.') + '</p>' +
    '<div class="jstat"><div><b id="jsN">' + bn(solvedCount()) + '</b><span>' + L('সমাধান করেছেন', 'solved') + '</span></div><div><b>' + bn(all.length) + '</b><span>' + L('মোট সমস্যা', 'problems') + '</span></div>' + [1, 2, 3].map(l => '<div><b>' + bn(all.filter(p => p.lv === l && solved()[p.id]).length) + ' / ' + bn(all.filter(p => p.lv === l).length) + '</b><span>' + LVN[l] + '</span></div>').join('') + '</div>' +
    '<div class="jfil"><div class="seg" id="jLv">' + [0, 1, 2, 3].map(l => '<button type="button" data-l="' + l + '"' + (l === lv ? ' class="on"' : '') + '>' + (l ? LVN[l] : L('সব স্তর', 'All levels')) + '</button>').join('') + '</div>' +
    '<div class="seg" id="jSt">' + [['', L('সব', 'All')], ['un', L('বাকি', 'Unsolved')], ['ok', L('সমাধান হয়েছে', 'Solved')]].map(([k, t]) => '<button type="button" data-s="' + k + '"' + (k === stf ? ' class="on"' : '') + '>' + t + '</button>').join('') + '</div>' +
    '<select id="jCh" aria-label="' + L('অধ্যায়', 'Chapter') + '"><option value="">' + L('সব অধ্যায়', 'All chapters') + '</option>' + CH.filter(c => c.probs && c.probs.length).map(c => '<option value="' + c.id + '"' + (c.id === chf ? ' selected' : '') + '>' + esc(plain(c.t)) + '</option>').join('') + '</select></div>' +
    '<div id="jList"></div></section>';
  const draw = () => {
    const S = solved();
    let h = '';
    CH.forEach(c => {
      if (chf && c.id !== chf) return;
      const l = (c.probs || []).filter(p => (!lv || p.lv === lv) && (!stf || (stf === 'ok') === !!S[p.id]));
      if (!l.length) return;
      h += '<h3 class="jch"><a href="#' + c.id + '">' + c.t + '</a><small>' + bn(l.filter(p => S[p.id]).length) + ' / ' + bn(l.length) + '</small></h3><div class="plist">' + l.map(probRow).join('') + '</div>';
    });
    $('jList').innerHTML = h || '<p>' + L('এই ছাঁকনিতে কোনো সমস্যা নেই।', 'No problems match this filter.') + '</p>';
    history.replaceState(null, '', '#problems' + (lv || stf || chf ? '?' + new URLSearchParams(Object.entries({ lv: lv || '', st: stf, ch: chf }).filter(x => x[1])).toString() : ''));
  };
  $('jLv').onclick = e => { const b = e.target.closest('button'); if (!b) return; lv = +b.dataset.l; $('jLv').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); draw(); };
  $('jSt').onclick = e => { const b = e.target.closest('button'); if (!b) return; stf = b.dataset.s; $('jSt').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); draw(); };
  $('jCh').onchange = e => { chf = e.target.value; draw(); };
  draw();
  $('mTitle').textContent = L('অনলাইন জাজ', 'Online judge');
  document.title = L('অনলাইন জাজ · সি শেখার গাইড', 'Online judge · Learn C');
}

/* ---------------- সমস্যার বিবরণ (সমস্যা পেজ আর পরীক্ষা দুই জায়গায়) ---------------- */
function statement(p) {
  const T = testsOf(p), ns = Math.min(p.samples || 2, T.length);
  return '<div class="pstmt">' + p.s + '</div>' +
    (p.inp ? '<h4>' + L('ইনপুট', 'Input') + '</h4><div>' + p.inp + '</div>' : '') +
    (p.outp ? '<h4>' + L('আউটপুট', 'Output') + '</h4><div>' + p.outp + '</div>' : '') +
    '<h4>' + L('নমুনা', 'Samples') + '</h4>' + T.slice(0, ns).map((t, i) => '<div class="smp"><div><span>' + L('ইনপুট ', 'Input ') + bn(i + 1) + '<button type="button" class="cpy" data-k="' + i + '">' + L('কপি', 'Copy') + '</button></span><pre>' + (t[0].trim() ? esc(t[0].replace(/\s+$/, '')) : '<span class="dim">' + L('(কোনো ইনপুট নেই)', '(no input)') + '</span>') + '</pre></div><div><span>' + L('আউটপুট ', 'Output ') + bn(i + 1) + '</span><pre>' + esc(t[1].replace(/\s+$/, '')) + '</pre></div></div>').join('') +
    (p.note ? '<div class="tip"><b>' + L('ব্যাখ্যা', 'Explanation') + '</b>' + p.note + '</div>' : '');
}
function wireCopy(root, p) {
  root.addEventListener('click', async e => {
    const b = e.target.closest('.cpy'); if (!b) return;
    try { await navigator.clipboard.writeText(testsOf(p)[+b.dataset.k][0]); b.textContent = '✓'; } catch { b.textContent = '✗'; }
    setTimeout(() => b.textContent = L('কপি', 'Copy'), 1200);
  });
}
/* এডিটর + চালান + জমা দিন: সমস্যা পেজ আর পরীক্ষা দুই জায়গায় একই */
function workbench(host, p, o) {
  host.innerHTML = '<div class="cb pp editing wb"><div class="bar"><div class="ttl"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="tab">main.c</span><span class="what">' + esc(plain(p.t)) + '</span></div><div class="act"></div></div><div class="cbEd"></div><div class="sinHost"></div>' +
    '<div class="outp"><div class="th"><span>TERMINAL</span><span>OUTPUT</span><small>' + L('প্রস্তুত', 'ready') + '</small></div><div class="cmd">$ <i>gcc main.c -o main && ./main &lt; input.txt</i></div><div class="res">' +
    L('"▶ চালান" আপনার দেওয়া ইনপুটে একবার চালায়। "⚖ জমা দিন" সব টেস্টে যাচাই করে।', '"▶ Run" runs once on your input. "⚖ Submit" checks all the tests.') + '</div></div><div class="jres" aria-live="polite"></div></div>';
  const box = host.querySelector('.wb'), act = box.querySelector('.act'), res = box.querySelector('.res'), small = box.querySelector('small'), jres = box.querySelector('.jres');
  const mk = (t, cls) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (cls) b.className = cls; act.appendChild(b); return b; };
  const runB = mk('▶ ' + L('চালান', 'Run'), 'run edit'), subB = mk('⚖ ' + L('জমা দিন', 'Submit'), 'run sub'), resetB = mk('↺ ' + L('রিসেট', 'Reset'));
  const ext = document.createElement('a'); ext.className = 'ext'; ext.target = '_blank'; ext.rel = 'noopener'; ext.textContent = 'Compiler Explorer ↗'; act.appendChild(ext);
  const ed = PG.editor(box.querySelector('.cbEd'), { onRun: () => run(), tabExits: true, onChange: v => o.save && o.save(v) });
  ed.set(o.code || STARTER());
  const T = testsOf(p);
  const sin = PG.stdinBox(box.querySelector('.sinHost'), T[0] ? T[0][0] : '');
  const links = () => { ext.href = PG.extUrl(ed.value, sin.value); };
  ['pointerdown', 'focus', 'click'].forEach(e => ext.addEventListener(e, links));
  let busy = false;
  async function run() {
    if (busy) return; busy = true; runB.classList.add('busy');
    small.textContent = L('কম্পাইল হচ্ছে…', 'compiling…');
    const r = await PG.runShow(res, ed.value, sin.value, { onJump: (l, c) => ed.jump(l, c) });
    if (r && r.compiled && !r.signal) {
      const hit = T.find(t => t[0].trim() === sin.value.trim());
      if (hit) res.insertAdjacentHTML('beforeend', JUDGE.same(r.stdout, hit[1], p.tol) ? '<div class="vd ok mini"><b>✓ ' + L('এই নমুনার উত্তর মিলেছে', 'This sample\'s answer matches') + '</b><span>' + L('এবার "জমা দিন" চাপুন', 'Now press "Submit"') + '</span></div>' : '<div class="vd bad mini"><b>✗ ' + L('নমুনার প্রত্যাশিত উত্তর:', 'The sample\'s expected answer:') + '</b><pre>' + esc(hit[1]) + '</pre></div>');
    }
    small.textContent = !r ? L('সার্ভারে পৌঁছানো যায়নি', 'server unreachable') : PG.runSummary(r).text;
    busy = false; runB.classList.remove('busy');
  }
  async function submit() {
    if (busy) return; busy = true; subB.classList.add('busy'); subB.textContent = '… ' + L('যাচাই হচ্ছে', 'Judging');
    jres.innerHTML = '<div class="vd run"><b>⚖ ' + L('জাজ চলছে…', 'Judging…') + '</b><span>' + bn(T.length) + L('টি টেস্ট: কম্পাইল, তারপর প্রতিটি টেস্ট আলাদা প্রসেসে', ' tests: compile, then each test in its own process') + '</span></div>';
    let R;
    try { R = await JUDGE.judge(p, ed.value); }
    catch (err) { jres.innerHTML = '<div class="vd bad"><b>' + L('সার্ভারে পৌঁছানো যায়নি', 'Could not reach the server') + '</b><span>' + esc(err && err.message || '') + '</span></div>'; busy = false; subB.classList.remove('busy'); subB.textContent = '⚖ ' + L('জমা দিন', 'Submit'); return; }
    jres.innerHTML = JUDGE.resultHTML(R, p, ed.value, { hide: o.hide });
    jres.querySelectorAll('.pgJump').forEach(b => b.onclick = () => ed.jump(+b.dataset.l, +b.dataset.c));
    o.onResult && o.onResult(R, ed.value);
    busy = false; subB.classList.remove('busy'); subB.textContent = '⚖ ' + L('জমা দিন', 'Submit');
    jres.scrollIntoView({ behavior: REDUCE.matches ? 'auto' : 'smooth', block: 'nearest' });
  }
  runB.onclick = run; subB.onclick = submit;
  resetB.onclick = () => { if (resetB.dataset.sure) { delete resetB.dataset.sure; resetB.textContent = '↺ ' + L('রিসেট', 'Reset'); ed.typeIn(STARTER()); o.save && o.save(''); return; } resetB.dataset.sure = 1; resetB.textContent = L('নিশ্চিত? আবার চাপুন', 'Sure? Press again'); setTimeout(() => { delete resetB.dataset.sure; resetB.textContent = '↺ ' + L('রিসেট', 'Reset'); }, 3000); };
  return { ed, sin, submit };
}

/* ---------------- একটি সমস্যার পেজ ---------------- */
function problemPage(id) {
  const p = probById(id);
  if (!p) { view().innerHTML = '<section class="wrap"><h1>' + L('সমস্যাটি পাওয়া যায়নি', 'Problem not found') + '</h1><p><a href="#problems">' + L('সব সমস্যা', 'All problems') + '</a></p></section>'; return; }
  const c = CH.find(x => x.id === p.ch), list = allProbs(), i = list.indexOf(p), prev = list[i - 1], next = list[i + 1];
  const DK = 'c-bn-sub-' + p.id;
  view().innerHTML = '<article class="ch prob"><div class="crumb"><a href="#problems">' + L('অনলাইন জাজ', 'Online judge') + '</a> · <a href="#' + c.id + '">' + c.t + '</a></div>' +
    '<h1>' + p.t + '</h1><div class="meta">' + levelChip(p.lv) + '<span id="pSt"></span><span>' + L('সময়সীমা ১ সেকেন্ড', 'Time limit 1 s') + '</span><span>' + bn(nTests(p)) + L('টি টেস্ট', nTests(p) === 1 ? ' test' : ' tests') + '</span></div>' +
    '<div id="pBody">' + statement(p) + '</div>' +
    (p.hint ? '<details class="hintD"><summary>💡 ' + L('ইঙ্গিত দেখুন', 'Show a hint') + '</summary><p>' + p.hint + '</p></details>' : '') +
    '<div id="pWB"></div><div id="pSol"></div>' +
    '<div class="fin"><span></span><span style="display:flex;gap:8px;flex-wrap:wrap">' + (prev ? '<a href="#p/' + prev.id + '">← ' + plain(prev.t) + '</a>' : '') + (next ? '<a class="nx" href="#p/' + next.id + '">' + plain(next.t) + ' →</a>' : '') + '</span></div></article>';
  wireCopy($('pBody'), p);
  const stLine = () => { const S = solved()[p.id], n = tries(p.id); $('pSt').innerHTML = S ? '<b class="okc">✓ ' + L('সমাধান হয়েছে', 'Solved') + '</b>' : n ? bn(n) + L(' বার চেষ্টা', ' attempts') : L('এখনো চেষ্টা হয়নি', 'Not attempted'); };
  const solBox = () => {
    const s = solOf(p); if (!s || (!solved()[p.id] && tries(p.id) < 3)) { $('pSol').innerHTML = ''; return; }
    $('pSol').innerHTML = '<details class="solD"><summary>📘 ' + L('একটি মডেল সমাধান দেখুন', 'See a model solution') + (solved()[p.id] ? '' : L(' (৩ বার চেষ্টার পর খুলেছে)', ' (unlocked after 3 attempts)')) + '</summary><pre class="solPre"><code>' + hl(s) + '</code></pre></details>';
  };
  stLine(); solBox();
  workbench($('pWB'), p, {
    code: st(DK), save: v => { v ? st(DK, v) : (function () { try { localStorage.removeItem(DK); } catch {} })(); },
    onResult: (R) => {
      const T = get(K_TRIES, {}); T[p.id] = (T[p.id] || 0) + 1; put(K_TRIES, T);
      if (R.verdict === 'AC') { const S = solved(); if (!S[p.id]) { S[p.id] = { at: Date.now(), tries: T[p.id] }; put(K_SOLVED, S); } celebrate(); }
      stLine(); solBox(); window.refreshToc && refreshToc();
    }
  });
  $('mTitle').textContent = plain(p.t);
  document.title = plain(p.t) + ' · ' + L('অনলাইন জাজ', 'Online judge');
}
function celebrate() {
  if (REDUCE.matches) return;
  const w = document.createElement('div'); w.className = 'confetti'; w.setAttribute('aria-hidden', 'true');
  w.innerHTML = Array.from({ length: 36 }, (_, i) => '<i style="left:' + (Math.random() * 100) + '%;background:' + ['#1e6fd9', '#22c3b5', '#f5b52e', '#2fb874', '#e2557b'][i % 5] + ';animation-delay:' + (Math.random() * .4) + 's;animation-duration:' + (1.2 + Math.random()) + 's"></i>').join('');
  document.body.appendChild(w); setTimeout(() => w.remove(), 2800);
}

/* ---------------- পরীক্ষার তালিকা ---------------- */
function examsPage() {
  const best = get(K_EXAM, {}), run = get(K_RUN, null);
  const taken = Object.keys(best).length, total = CH.filter(c => c.exam).length * 3;
  const avg = taken ? Math.round(Object.values(best).reduce((s, b) => s + b.best, 0) / taken) : 0;
  let h = '<section class="wrap jpage"><p class="pgKick">' + L('নিজেকে যাচাই', 'Test yourself') + '</p><h1>' + L('পরীক্ষা', 'Exams') + '</h1><p>' +
    L('প্রতিটি বিষয়ে তিন স্তরের সময় বাঁধা পরীক্ষা: শুরু (' + bn(TIME[1]) + ' মিনিট), মাঝারি (' + bn(TIME[2]) + ' মিনিট), কঠিন (' + bn(TIME[3]) + ' মিনিট)। প্রতিটিতে ৫টি MCQ (প্রতিটি ১০ নম্বর) আর বেশিরভাগে একটি কোডিং সমস্যা (৫০ নম্বর, যতগুলো টেস্ট পাস ততটুকু নম্বর)। শেষে প্রতিটি ভুলের ব্যাখ্যা পাবেন। সেরা নম্বর সংরক্ষিত থাকে।',
      'Timed exams at three levels for every topic: beginner (' + TIME[1] + ' min), medium (' + TIME[2] + ' min) and hard (' + TIME[3] + ' min). Each has 5 MCQs (10 points each) and most have a coding problem (50 points, partial credit per test passed). At the end every mistake is explained. Your best score is saved.') + '</p>' +
    '<div class="jstat"><div><b>' + bn(taken) + ' / ' + bn(total) + '</b><span>' + L('দেওয়া হয়েছে', 'taken') + '</span></div><div><b>' + bn(avg) + '%</b><span>' + L('গড় সেরা নম্বর', 'average best') + '</span></div><div><b>' + bn(Object.values(best).filter(b => b.best >= 80).length) + '</b><span>' + L('৮০%-এর বেশি', 'above 80%') + '</span></div></div>';
  if (run && !run.done) { const [cid, lv] = run.key.split('-'), c = CH.find(x => x.id === cid); if (c) h += '<div class="tip"><b>' + L('একটি পরীক্ষা চলছে', 'An exam is in progress') + '</b><a href="#exam/' + cid + '/' + lv + '">' + c.t + ' · ' + LVN[+lv] + ' →</a></div>'; }
  PARTS.forEach((pt, pi) => {
    const l = CH.filter(c => c.p === pi && c.exam); if (!l.length) return;
    h += '<h3 class="jch">' + bn(pi) + '. ' + pt + '</h3><div class="erows">' + l.map(c => '<div class="erow"><a class="et" href="#' + c.id + '">' + c.t + '</a>' + [1, 2, 3].map(lv => { const b = best[c.id + '-' + lv]; return c.exam[lv] ? '<a class="eb ' + LVC[lv] + (b ? (b.best >= 80 ? ' hi' : ' done') : '') + '" href="#exam/' + c.id + '/' + lv + '">' + LVN[lv] + '<b>' + (b ? bn(b.best) + '%' : '—') + '</b></a>' : ''; }).join('') + '</div>').join('') + '</div>';
  });
  view().innerHTML = h + '</section>';
  $('mTitle').textContent = L('পরীক্ষা', 'Exams');
  document.title = L('পরীক্ষা · সি শেখার গাইড', 'Exams · Learn C');
}

/* ---------------- একটি পরীক্ষা ---------------- */
let tick = 0;
function stop() { clearInterval(tick); tick = 0; document.body.classList.remove('inExam'); }
function examPage(cid, lv) {
  const c = CH.find(x => x.id === cid); lv = +lv;
  if (!c || !c.exam || !c.exam[lv]) { view().innerHTML = '<section class="wrap"><h1>' + L('পরীক্ষাটি পাওয়া যায়নি', 'Exam not found') + '</h1><p><a href="#exams">' + L('সব পরীক্ষা', 'All exams') + '</a></p></section>'; return; }
  const key = c.id + '-' + lv, qs = c.exam[lv], p = examProb(c, lv);
  const maxPts = qs.length * MCQ_PTS + (p ? CODE_PTS : 0);
  const run = get(K_RUN, null);
  $('mTitle').textContent = L('পরীক্ষা', 'Exam'); document.title = plain(c.t) + ' · ' + LVN[lv] + ' · ' + L('পরীক্ষা', 'Exam');
  if (run && run.key === key && run.done) return results(c, lv, run);
  if (run && run.key === key && !run.done) return live(c, lv, run);
  const best = get(K_EXAM, {})[key];
  const other = run && !run.done && run.key !== key ? run : null;
  view().innerHTML = '<section class="wrap exIntro"><div class="crumb"><a href="#exams">' + L('পরীক্ষা', 'Exams') + '</a> · <a href="#' + c.id + '">' + c.t + '</a></div>' +
    '<h1>' + c.t + ' · ' + L('পরীক্ষা', 'Exam') + '</h1><div class="meta">' + levelChip(lv) + '<span>⏱ ' + bn(TIME[lv]) + L(' মিনিট', ' minutes') + '</span><span>' + bn(maxPts) + L(' নম্বর', ' points') + '</span>' + (best ? '<span>' + L('আপনার সেরা: ', 'Your best: ') + bn(best.best) + '%</span>' : '') + '</div>' +
    '<div class="rules"><h3>' + L('নিয়ম', 'Rules') + '</h3><ul>' +
      '<li>' + bn(qs.length) + L('টি বহুনির্বাচনী প্রশ্ন, প্রতিটি ', ' multiple-choice questions, ') + bn(MCQ_PTS) + L(' নম্বর। ভুলে নম্বর কাটা নেই।', ' points each. No negative marking.') + '</li>' +
      (p ? '<li>' + L('১টি কোডিং সমস্যা (', '1 coding problem (') + bn(CODE_PTS) + L(' নম্বর): যতগুলো টেস্ট পাস, ততটুকু নম্বর। যতবার খুশি জমা দেওয়া যায়, সেরাটা গোনা হবে।', ' points): partial credit per test passed. Submit as often as you like; the best counts.') + '</li>' : '') +
      '<li>' + L('ঘড়ি চলতেই থাকবে, অন্য পাতায় গেলেও। ফিরে এলে যেখানে ছিলেন সেখান থেকে শুরু।', 'The clock keeps running even if you leave the page. Come back to continue where you were.') + '</li>' +
      '<li>' + L('সময় শেষ হলে নিজে থেকেই জমা হয়ে যাবে। শেষে প্রতিটি প্রশ্নের সঠিক উত্তর আর ব্যাখ্যা দেখাবে।', 'When time runs out it is submitted automatically. At the end you see every correct answer with an explanation.') + '</li></ul></div>' +
    (other ? '<div class="warn"><b>' + L('অন্য একটি পরীক্ষা চলছে', 'Another exam is in progress') + '</b>' + L('এটি শুরু করলে সেটি বাতিল হবে।', 'Starting this one cancels it.') + '</div>' : '') +
    '<button type="button" class="go bigGo" id="exGo">▶ ' + L('পরীক্ষা শুরু করুন', 'Start the exam') + '</button></section>';
  $('exGo').onclick = () => { const r = { key, start: Date.now(), ans: {}, code: '', best: null }; put(K_RUN, r); live(c, lv, r); };
}
function live(c, lv, run) {
  const key = c.id + '-' + lv, qs = c.exam[lv], p = examProb(c, lv), end = run.start + TIME[lv] * 60000;
  if (Date.now() >= end) return finish(c, lv, run);
  document.body.classList.add('inExam');
  view().innerHTML = '<section class="wrap exLive"><div class="exBar"><span class="exT">' + c.t + ' · ' + LVN[lv] + '</span><span class="exClock" id="exClock" role="timer" aria-live="off"></span><span class="exProg" id="exProg"></span><button type="button" id="exFin" class="go">' + L('শেষ করুন ও জমা দিন', 'Finish and submit') + '</button></div>' +
    '<h2>' + L('ক. বহুনির্বাচনী প্রশ্ন', 'A. Multiple-choice questions') + '</h2>' +
    qs.map((x, i) => '<fieldset class="mcq" data-i="' + i + '"><legend>' + bn(i + 1) + '. ' + x.q + '</legend>' + x.o.map((o, j) => '<label><input type="radio" name="q' + i + '" value="' + j + '"' + (run.ans[i] === j ? ' checked' : '') + '><span>' + o + '</span></label>').join('') + '</fieldset>').join('') +
    (p ? '<h2>' + L('খ. কোডিং সমস্যা: ', 'B. Coding problem: ') + p.t + '</h2><div class="pbox">' + statement(p) + '</div><div id="exWB"></div>' : '') +
    '</section>';
  const save = () => put(K_RUN, run);
  view().querySelectorAll('.mcq input').forEach(r => r.onchange = () => { run.ans[+r.closest('.mcq').dataset.i] = +r.value; save(); prog(); });
  const prog = () => { $('exProg').textContent = bn(Object.keys(run.ans).length) + '/' + bn(qs.length) + ' MCQ' + (p ? ' · ' + L('কোড ', 'code ') + (run.best ? bn(run.best.passed) + '/' + bn(run.best.total) : '—') : ''); };
  prog();
  if (p) { wireCopy(view().querySelector('.pbox'), p); workbench($('exWB'), p, { code: run.code, hide: true, save: v => { run.code = v; save(); }, onResult: (R, code) => { if (!run.best || R.passed > run.best.passed) run.best = { passed: R.passed, total: R.total, verdict: R.verdict, code }; save(); prog(); } }); }
  const clock = () => {
    const left = (end - Date.now()) / 1000;
    const el = $('exClock'); if (!el) { stop(); return; }
    el.textContent = '⏱ ' + fmtT(left); el.classList.toggle('low', left < 60);
    if (left <= 0) { stop(); finish(c, lv, get(K_RUN, run)); }
  };
  clock(); clearInterval(tick); tick = setInterval(clock, 1000);
  $('exFin').onclick = () => {
    const b = $('exFin');
    const miss = qs.length - Object.keys(run.ans).length;
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = (miss ? bn(miss) + L('টি প্রশ্ন বাকি। ', ' unanswered. ') : '') + L('নিশ্চিত? আবার চাপুন', 'Sure? Press again'); setTimeout(() => { if ($('exFin')) { delete b.dataset.sure; b.textContent = L('শেষ করুন ও জমা দিন', 'Finish and submit'); } }, 3500); return; }
    stop(); finish(c, lv, get(K_RUN, run));
  };
}
function score(c, lv, run) {
  const qs = c.exam[lv], p = examProb(c, lv);
  const mc = qs.reduce((s, x, i) => s + (run.ans[i] === x.a ? MCQ_PTS : 0), 0);
  const cd = p && run.best && run.best.total ? Math.round(CODE_PTS * run.best.passed / run.best.total) : 0;
  const max = qs.length * MCQ_PTS + (p ? CODE_PTS : 0);
  return { mc, cd, max, pct: Math.round(100 * (mc + cd) / max) };
}
function finish(c, lv, run) {
  stop();
  run.done = true; run.end = Math.min(Date.now(), run.start + TIME[lv] * 60000);
  const sc = score(c, lv, run), key = c.id + '-' + lv, B = get(K_EXAM, {});
  B[key] = { best: Math.max(sc.pct, (B[key] && B[key].best) || 0), last: sc.pct, at: Date.now() };
  put(K_EXAM, B); put(K_RUN, run);
  results(c, lv, run);
}
async function results(c, lv, run) {
  stop();
  const qs = c.exam[lv], p = examProb(c, lv), sc = score(c, lv, run), key = c.id + '-' + lv;
  const used = Math.round(((run.end || Date.now()) - run.start) / 1000);
  const grade = sc.pct >= 90 ? L('অসাধারণ! 🏆', 'Outstanding! 🏆') : sc.pct >= 70 ? L('খুব ভালো! 🎉', 'Very good! 🎉') : sc.pct >= 50 ? L('ভালো, আরেকটু অনুশীলন করুন', 'Good, a little more practice') : L('অধ্যায়টি আবার পড়ে চেষ্টা করুন', 'Re-read the chapter and try again');
  const next = lv < 3 && c.exam[lv + 1] ? '<a class="go" href="#exam/' + c.id + '/' + (lv + 1) + '">' + L('পরের স্তর: ', 'Next level: ') + LVN[lv + 1] + ' →</a>' : '';
  view().innerHTML = '<section class="wrap exRes"><div class="crumb"><a href="#exams">' + L('পরীক্ষা', 'Exams') + '</a> · <a href="#' + c.id + '">' + c.t + '</a></div>' +
    '<h1>' + L('ফলাফল', 'Results') + ': ' + c.t + ' · ' + LVN[lv] + '</h1>' +
    '<div class="score ' + (sc.pct >= 70 ? 'ok' : sc.pct >= 50 ? 'mid' : 'bad') + '"><div class="ring" style="--p:' + sc.pct + '"><b>' + bn(sc.pct) + '%</b></div><div><h2>' + grade + '</h2><p>MCQ: <b>' + bn(sc.mc) + ' / ' + bn(qs.length * MCQ_PTS) + '</b>' + (p ? ' · ' + L('কোড: ', 'Code: ') + '<b>' + bn(sc.cd) + ' / ' + bn(CODE_PTS) + '</b>' : '') + ' · ' + L('সময়: ', 'Time: ') + fmtT(used) + '</p><p>' + L('সেরা নম্বর: ', 'Best score: ') + bn(get(K_EXAM, {})[key].best) + '%</p>' +
    '<div class="row"><button type="button" class="go alt" id="exAgain">↻ ' + L('আবার দিন', 'Retake') + '</button>' + next + '<a class="go alt" href="#' + c.id + '">' + L('অধ্যায়ে ফিরুন', 'Back to the chapter') + '</a></div></div></div>' +
    '<h2>' + L('ক. বহুনির্বাচনী প্রশ্নের উত্তর ও ব্যাখ্যা', 'A. MCQ answers and explanations') + '</h2>' +
    qs.map((x, i) => { const a = run.ans[i], ok = a === x.a; return '<div class="rv ' + (ok ? 'ok' : 'bad') + '"><p><b>' + (ok ? '✓' : '✗') + ' ' + bn(i + 1) + '.</b> ' + x.q + '</p><ul>' + x.o.map((o, j) => '<li class="' + (j === x.a ? 'y' : j === a ? 'n' : '') + '">' + o + (j === a ? ' <em>' + L('(আপনার উত্তর)', '(your answer)') + '</em>' : '') + '</li>').join('') + '</ul>' + (a == null ? '<p class="dim">' + L('উত্তর দেওয়া হয়নি।', 'Not answered.') + '</p>' : '') + '<p class="ex"><span>' + L('ব্যাখ্যা', 'Explanation') + '</span> ' + x.e + '</p></div>'; }).join('') +
    (p ? '<h2>' + L('খ. কোডিং সমস্যা: ', 'B. Coding problem: ') + p.t + '</h2><div id="exCode"></div>' : '') + '</section>';
  $('exAgain').onclick = () => { put(K_RUN, null); examPage(c.id, lv); };
  if (p) {
    const box = $('exCode');
    if (!run.best) { box.innerHTML = '<p class="dim">' + L('কোনো কোড জমা দেওয়া হয়নি।', 'No code was submitted.') + '</p>' + solHTML(p); return; }
    box.innerHTML = '<div class="vd run"><b>' + L('আপনার সেরা জমা আবার যাচাই হচ্ছে, এবার সব টেস্টের বিস্তারিতসহ…', 'Re-checking your best submission, now with every test shown…') + '</b></div>';
    try { const R = await JUDGE.judge(p, run.best.code); if (!$('exCode')) return; box.innerHTML = '<pre class="solPre"><code>' + hl(run.best.code) + '</code></pre>' + JUDGE.resultHTML(R, p, run.best.code, { hide: false }) + solHTML(p); }
    catch { if ($('exCode')) box.innerHTML = '<p>' + L('আপনার সেরা জমা: ', 'Your best submission: ') + bn(run.best.passed) + '/' + bn(run.best.total) + L(' টেস্ট পাস।', ' tests passed.') + '</p><pre class="solPre"><code>' + hl(run.best.code) + '</code></pre>' + solHTML(p); }
  }
}
const solHTML = p => { const s = solOf(p); return s ? '<details class="solD"><summary>📘 ' + L('মডেল সমাধান', 'Model solution') + '</summary><pre class="solPre"><code>' + hl(s) + '</code></pre></details>' : ''; };

/* ---------------- রাউটার ---------------- */
function route(id) {
  if (id === 'problems' || id.startsWith('problems?')) { problemsPage(id.slice(9)); return true; }
  if (id.startsWith('p/')) { problemPage(id.slice(2)); return true; }
  if (id === 'exams') { examsPage(); return true; }
  if (id.startsWith('exam/')) { const [, cid, lv] = id.split('/'); examPage(cid, lv); return true; }
  return false;
}
window.EXAM = { allProbs, solvedCount, chapterBlock, wireChapter, route, stop, probById };
}
