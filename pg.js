/* ======================= সি প্লেগ্রাউন্ড / C Playground =======================
   কোড চলে আসল gcc কম্পাইলারে: প্রথমে Wandbox (gcc 13.2), না পেলে Compiler Explorer (godbolt.org)।
   PG.editor()  : যেকোনো জায়গায় বসানো যায় এমন কোড এডিটর
   PG.exec()    : কম্পাইল + রান (stdin সহ);  PG.format(): clang-format;  PG.colorErr(): gcc বার্তা রঙিন */
{
const WANDBOX = 'https://wandbox.org/api/compile.json', WB_GCC = 'gcc-13.2.0-c';
const CE = 'https://godbolt.org', CE_GCC = 'cg132';
const DRAFT = 'c-bn-pg-draft-' + (window.LANG === 'en' ? 'en' : 'bn');
const WELCOME = L(`// সি প্লেগ্রাউন্ডে স্বাগতম!
// কোড বদলান, তারপর ▶ চালান চাপুন (বা Ctrl + Enter)।
// scanf দিয়ে ইনপুট নিলে নিচের "ইনপুট (stdin)" বক্সে লিখে দিন।
`, `// Welcome to the C Playground!
// Change the code, then press ▶ Run (or Ctrl + Enter).
// If you read input with scanf, type it in the "Input (stdin)" box below.
`) + `
#include <stdio.h>

int main(void) {
    char name[50];
    int n;

    scanf("%49s %d", name, &n);
    printf("Hello, %s!\\n", name);

${L('    // ১ থেকে n পর্যন্ত বর্গ', '    // the squares from 1 to n')}
    for (int i = 1; i <= n; i++) {
        printf("%d x %d = %d\\n", i, i, i * i);
    }
    return 0;
}`;
const WELCOME_IN = 'Coder 5';
const st = window.st = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const b64e = window.b64e = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = window.b64d = s => { try { s = s.replace(/-/g, '+').replace(/_/g, '/'); return new TextDecoder().decode(Uint8Array.from(atob(s + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0))); } catch { return null; } };
/* ---------------- এডিটর ---------------- */
function editor(host, opts = {}) {
  host.classList.add('pgEdBox');
  host.innerHTML = '<div class="pgScroll"><div class="pgGut" aria-hidden="true"></div><div class="pgCode"><div class="pgLine" aria-hidden="true"></div><pre class="pgHl" aria-hidden="true"></pre>' +
    '<textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="' + L('সি কোড এডিটর', 'C code editor') + '"></textarea></div></div>';
  const sc = host.querySelector('.pgScroll'), ta = host.querySelector('textarea'), hlEl = host.querySelector('.pgHl'), gut = host.querySelector('.pgGut'), lineEl = host.querySelector('.pgLine');
  let nLines = 0, raf = 0, typing = false;
  const lh = () => parseFloat(getComputedStyle(ta).lineHeight) || 24;
  function paint() {
    hlEl.innerHTML = hl(ta.value) + '\n';
    const n = ta.value.split('\n').length;
    if (n !== nLines) { nLines = n; gut.innerHTML = Array.from({ length: n }, (_, i) => '<b>' + (i + 1) + '</b>').join(''); }
    caret();
  }
  function setLine(ln) {
    lineEl.style.transform = 'translate3d(0,' + (ln * lh()) + 'px,0)';
    const on = gut.querySelector('b.on'); if (on) on.classList.remove('on');
    if (gut.children[ln]) gut.children[ln].classList.add('on');
  }
  function caret() {
    if (typing) return;
    const before = ta.value.slice(0, ta.selectionStart).split('\n');
    const ln = before.length - 1, col = before[before.length - 1].length;
    setLine(ln);
    opts.onPos && opts.onPos(ln + 1, col + 1);
  }
  function insert(text, from = ta.selectionStart, to = ta.selectionEnd) {
    ta.focus(); ta.setSelectionRange(from, to);
    if (!document.execCommand || !document.execCommand('insertText', false, text)) ta.setRangeText(text, from, to, 'end');
    paint();
  }
  function stopTyping() {
    if (!typing) return;
    cancelAnimationFrame(raf); typing = false; ta.readOnly = false;
    host.classList.remove('typing'); paint();
  }
  /* মসৃণ টাইপিং: পুরো লেখা আগেই বসানো থাকে (তাই কিছু নড়ে না), শুধু প্রতিটি অক্ষরের opacity বদলায়।
     requestAnimationFrame স্ক্রিনের রিফ্রেশ রেটেই চলে — ৯০/১২০ Hz স্ক্রিনে ৯০/১২০ fps। */
  function typeIn(src) {
    stopTyping();
    ta.value = src.replace(/\s+$/, '') + '\n'; paint();
    sc.scrollTop = 0; sc.scrollLeft = 0;
    if (REDUCE.matches) return;
    const units = unitize(hlEl);
    const N = units.length; if (!N) return;
    const cps = Math.max(70, N / 3.2), FADE = 5;      // লম্বা কোডও ~৩ সেকেন্ডে
    for (const u of units) if (u.el) u.el.style.opacity = '0';
    const car = document.createElement('span'); car.className = 'pgCar';
    typing = true; ta.readOnly = true; host.classList.add('typing');
    let shown = 0, lastLine = -1; const t0 = performance.now();
    const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
    const frame = now => {
      const pos = (now - t0) / 1000 * cps;
      const hi = Math.min(N, Math.ceil(pos) + 1);
      for (let i = shown; i < hi; i++) { const u = units[i]; if (u.el) u.el.style.opacity = ease((pos - i) / FADE + .3).toFixed(3); }
      while (shown < N && pos - shown >= FADE) { if (units[shown].el) units[shown].el.style.opacity = ''; shown++; }
      const k = Math.min(N - 1, Math.max(0, Math.floor(pos))), cur = units[k];
      const ln = cur.el ? cur.line : cur.line + 1;
      if (ln !== lastLine) {
        lastLine = ln; setLine(ln);
        const y = ln * lh(), view = sc.clientHeight;            // কার্সর দৃশ্যমান রাখো
        if (y > sc.scrollTop + view - 60) sc.scrollTop = y - view + 90;
      }
      if (cur.el) cur.el.after(car); else { const nx = units[k + 1]; nx && nx.el && nx.el.before(car); }
      if (pos >= N + FADE) { car.remove(); stopTyping(); opts.onTyped && opts.onTyped(); return; }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }
  ta.addEventListener('input', () => { paint(); opts.onChange && opts.onChange(ta.value); });
  ['keyup', 'click', 'focus'].forEach(e => ta.addEventListener(e, caret));
  host.addEventListener('pointerdown', stopTyping);
  ta.addEventListener('keydown', e => {
    if (typing) { stopTyping(); }
    const v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
    const ls = v.lastIndexOf('\n', s - 1) + 1;
    const lineEnd = () => { const le = v.indexOf('\n', en - (en > s && v[en - 1] === '\n' ? 1 : 0)); return le < 0 ? v.length : le; };
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); opts.onRun && opts.onRun(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); opts.onSave && opts.onSave(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
      e.preventDefault(); const end = lineEnd();
      const lines = v.slice(ls, end).split('\n');
      const all = lines.every(l => /^\s*\/\//.test(l) || !l.trim());
      const nw = lines.map(l => !l.trim() ? l : all ? l.replace(/^(\s*)\/\/ ?/, '$1') : l.replace(/^(\s*)/, '$1// ')).join('\n');
      insert(nw, ls, end); ta.setSelectionRange(ls, ls + nw.length); return;
    }
    if (e.key === 'Escape') { ta.dataset.esc = '1'; return; }      // Esc তারপর Tab = এডিটর থেকে বের হওয়া (কিবোর্ড ব্যবহারকারীদের জন্য)
    if (e.key === 'Tab' && ta.dataset.esc) { delete ta.dataset.esc; return; }
    delete ta.dataset.esc;
    if (e.key === 'Tab') {
      e.preventDefault();
      if (s === en && !e.shiftKey) { insert('    '); return; }
      const end = lineEnd();
      const nw = v.slice(ls, end).split('\n').map(l => e.shiftKey ? l.replace(/^ {1,4}/, '') : '    ' + l).join('\n');
      insert(nw, ls, end); ta.setSelectionRange(ls, ls + nw.length); return;
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const ind = v.slice(ls, s).match(/^\s*/)[0];
      const prev = v.slice(ls, s).trimEnd().slice(-1), next = v[en];
      if (prev && '{[('.includes(prev) && next && '}])'.includes(next)) { insert('\n' + ind + '    \n' + ind); ta.setSelectionRange(s + ind.length + 5, s + ind.length + 5); caret(); }
      else insert('\n' + ind + (prev && '{[('.includes(prev) ? '    ' : ''));
      return;
    }
    if (e.key === '}' && s === en && /^\s+$/.test(v.slice(ls, s)) && v.slice(ls, s).length >= 4) { e.preventDefault(); insert(v.slice(ls, s - 4) + '}', ls, s); return; }
    const pairs = { '(': ')', '[': ']', '{': '}', '"': '"' };
    if (pairs[e.key] && s !== en) { e.preventDefault(); insert(e.key + v.slice(s, en) + pairs[e.key]); return; }
    if (')]}'.includes(e.key) && e.key && s === en && v[s] === e.key) { e.preventDefault(); ta.setSelectionRange(s + 1, s + 1); caret(); return; }
    if (pairs[e.key] && s === en && e.key !== '"' && (!v[s] || /[\s)\]};,]/.test(v[s]))) { e.preventDefault(); insert(e.key + pairs[e.key]); ta.setSelectionRange(s + 1, s + 1); caret(); }
  });
  return {
    ta, scroll: sc,
    get value() { return ta.value; },
    set(src) { stopTyping(); ta.value = src.replace(/\s+$/, '') + '\n'; paint(); sc.scrollTop = 0; },
    typeIn, insert, paint, focus: () => ta.focus({ preventScroll: true }),
    jump(l, c) { const lines = ta.value.split('\n'); l = Math.min(l, lines.length) - 1; const at = lines.slice(0, l).reduce((n, x) => n + x.length + 1, 0) + Math.max(0, c - 1); ta.focus(); ta.setSelectionRange(at, at); caret(); sc.scrollTop = Math.max(0, l * lh() - 80); }
  };
}

/* ---------------- কম্পাইলার সার্ভার ---------------- */
const FLAGS = { debug: ['-std=gnu17', '-O0', '-g'], release: ['-std=gnu17', '-O2'] };
const LINK = ['-Wl,--no-as-needed', '-lm'];
let backend = null;                                  // যেটা একবার কাজ করেছে সেটাই পরে প্রথমে
async function post(url, body, accept) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 45000);
  try {
    const r = await fetch(url, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, accept ? { Accept: 'application/json' } : {}), body: JSON.stringify(body), signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}
const SIGS = { 'Segmentation fault': 'SIGSEGV', 'Floating point exception': 'SIGFPE', 'Aborted': 'SIGABRT', 'Killed': 'SIGKILL', 'Alarm clock': 'SIGALRM', 'CPU time limit exceeded': 'SIGXCPU', 'Bus error': 'SIGBUS', 'Illegal instruction': 'SIGILL' };
const sigName = s => !s ? null : /^SIG/.test(s) ? s : SIGS[s] || s;
const ceText = a => Array.isArray(a) ? a.map(x => x.text).join('\n') : (a || '');
const tidy = s => (s || '').replace(/[‘’]/g, "'").replace(/(?:\bprog\.c|<source>|\/tmp\/[\w./-]*?\.c|\bexample\.c)(?=:)/g, 'main.c').replace(/\/usr\/bin\/ld: \/tmp\/[^\n:]*\.o: /g, '/usr/bin/ld: main.o: ').replace(/\/tmp\/\w+\.o/g, 'main.o').replace(/__user_main/g, 'main');
/* ফলাফল সবসময় একই আকারে: {compiled, ok, stdout, stderr, cmsg, exit, signal, via} */
async function viaWandbox(code, o) {
  const r = await post(WANDBOX, { compiler: WB_GCC, code, stdin: o.stdin || '', options: 'warning', 'compiler-option-raw': FLAGS[o.mode || 'debug'].concat(o.flags || [], LINK).join('\n'), 'runtime-option-raw': (o.args || '').trim().split(/\s+/).filter(Boolean).join('\n'), save: false });
  const cmsg = tidy(r.compiler_error || '') + (r.compiler_output ? tidy(r.compiler_output) : '');
  const compiled = !/\berror\b[^\n]*:|undefined reference|ld returned/.test(cmsg) || r.program_output !== undefined;
  const exit = r.status === undefined || r.status === null || r.status === '' ? null : +r.status;
  const signal = sigName(r.signal);
  return { compiled, ok: compiled && !signal && exit === 0, stdout: r.program_output || '', stderr: tidy(r.program_error || ''), cmsg, exit: compiled ? exit : null, signal, via: 'Wandbox · gcc 13.2' };
}
async function viaCE(code, o) {
  const r = await post(CE + '/api/compiler/' + CE_GCC + '/compile', { source: code, compiler: CE_GCC, lang: 'c', allowStoreCodeDebug: false,
    options: { userArguments: ['-Wall', '-Wextra'].concat(FLAGS[o.mode || 'debug'], o.flags || [], LINK).join(' '), executeParameters: { args: (o.args || '').trim().split(/\s+/).filter(Boolean), stdin: o.stdin || '' },
      compilerOptions: { executorRequest: true }, filters: { execute: true }, tools: [], libraries: [] } }, true);
  const br = r.buildResult || {};
  const cmsg = tidy(ceText(br.stderr) + (ceText(br.stdout) ? '\n' + ceText(br.stdout) : ''));
  const compiled = br.code === undefined ? r.didExecute !== false : br.code === 0;
  let stderr = tidy(ceText(r.stderr)), signal = null;
  const sm = stderr.match(/Program terminated with signal: (SIG\w+)/); if (sm) { signal = sm[1]; stderr = stderr.replace(sm[0], '').trim(); }
  if (r.timedOut) signal = 'SIGKILL';
  return { compiled, ok: compiled && !signal && r.code === 0, stdout: ceText(r.stdout) + (ceText(r.stdout) ? '\n' : ''), stderr, cmsg, exit: compiled && !signal ? r.code : null, signal, via: 'Compiler Explorer · gcc 13.2' };
}
async function exec(code, o = {}) {
  const order = backend === 'ce' ? [viaCE, viaWandbox] : [viaWandbox, viaCE];
  let err;
  for (const f of order) {
    try { const r = await f(code, o); backend = f === viaCE ? 'ce' : 'wb'; return r; }
    catch (e) { err = e; }
  }
  throw err;
}
async function format(code) {
  const r = await post(CE + '/api/format/clangformat', { source: code, base: 'LLVM', useSpaces: true, tabWidth: 4 }, true);
  if (r.exit !== 0 && r.exit !== undefined) throw new Error(r.answer || 'format failed');
  return r.answer;
}
/* Compiler Explorer-এ একই কোড + ইনপুট নিয়ে খোলার লিংক */
function extUrl(code, stdin = '') {
  const state = { sessions: [{ id: 1, language: 'c', source: code, compilers: [], executors: [{ compiler: { id: CE_GCC, libs: [], options: '-std=gnu17 -Wall -Wextra' }, stdin, stdinVisible: true, compilerOutputVisible: true, arguments: '', argsVisible: false, wrap: false }] }] };
  return CE + '/clientstate/' + encodeURIComponent(btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(state)))));
}
const needsInput = code => /\b(scanf|getchar|fgets\s*\([^)]*stdin|gets|getline\s*\([^)]*stdin|fread\s*\([^)]*stdin)\b/.test(code);

/* gcc বার্তা রঙিন; ফেরত দেয় এররের সংখ্যা */
function colorErr(el, txt) {
  let errs = 0;
  el.innerHTML = txt.split('\n').map(l => {
    let h = esc(l).replace(/(main\.c):(\d+):(\d+)/g, '<button type="button" class="pgJump" data-l="$2" data-c="$3">$1:$2:$3</button>');
    if (/: (fatal )?error:/.test(l) || /undefined reference|ld returned/.test(l)) { errs++; return '<span class="e">' + h + '</span>'; }
    if (/: warning:/.test(l)) return '<span class="w">' + h + '</span>';
    if (/: note:/.test(l)) return '<span class="n">' + h + '</span>';
    if (/^\s*\d+ \|/.test(l) || /^\s*\|/.test(l)) return '<span class="g">' + h + '</span>';
    return h;
  }).join('\n');
  return errs;
}
function offlineMsg(err, code, stdin) {
  return '<span class="e">' + L('কম্পাইলার সার্ভারে পৌঁছানো গেল না', 'Could not reach the compiler server') + '</span> (' + esc(err && err.name === 'AbortError' ? L('সময় শেষ', 'timed out') : (err && err.message) || L('নেটওয়ার্ক', 'network')) + ').\n\n' +
    L('ইন্টারনেট সংযোগ দেখুন। Wandbox আর Compiler Explorer দুটোই চেষ্টা করা হয়েছে।\n', 'Check your internet connection. Both Wandbox and Compiler Explorer were tried.\n') +
    '<a class="pgExt" target="_blank" rel="noopener" href="' + extUrl(code, stdin) + '">' + L('একই কোড Compiler Explorer-এ খুলুন ↗', 'Open the same code in Compiler Explorer ↗') + '</a>';
}
/* রানের ফল এক লাইনে: সফল / কম্পাইল এরর / ক্র্যাশ / সময় শেষ */
function runSummary(r) {
  if (!r.compiled) return { kind: 'bad', text: '✗ ' + L('কম্পাইল এরর', 'Compile error') };
  if (r.signal) return { kind: 'bad', text: '✗ ' + (window.JUDGE ? JUDGE.sigText(r.signal) : r.signal) };
  if (r.exit) return { kind: 'bad', text: '✗ ' + L('প্রোগ্রাম শেষ হলো কোড ', 'Program exited with code ') + r.exit };
  return { kind: 'ok', text: '✓ ' + L('সফল', 'Success') };
}

window.PG = { editor, exec, format, colorErr, offlineMsg, extUrl, needsInput, runSummary, FLAGS, LINK, post, tidy, sigName };

/* ---------------- রান করে ফল দেখানো (কোড ব্লক, প্র্যাকটিস, প্লেগ্রাউন্ড সবার জন্য এক) ----------------
   res: যে বক্সে আউটপুট বসবে; ফেরত দেয় r (exec-এর ফল) */
async function runShow(res, code, stdin, o = {}) {
  res.classList.remove('fresh');
  let r;
  try { r = await exec(code, { stdin, mode: o.mode, args: o.args }); }
  catch (err) { res.innerHTML = offlineMsg(err, code, stdin); res.classList.add('fresh'); return null; }
  let h = '';
  if (r.compiled) {
    h += r.stdout ? esc(r.stdout) : '<span class="dim">' + L('(কোনো আউটপুট নেই)', '(no output)') + '</span>';
    if (r.stderr) h += '\n<span class="e">' + esc(r.stderr) + '</span>';
    if (r.signal || r.exit) h += '\n<span class="e">' + esc(runSummary(r).text) + '</span>';
  }
  res.innerHTML = h;
  if (r.cmsg && r.cmsg.trim()) {
    const box = document.createElement('div'); box.className = 'cmsg' + (r.compiled ? ' warnOnly' : '');
    const head = document.createElement('div'); head.className = 'cmsgH';
    head.textContent = r.compiled ? '⚠ ' + L('কম্পাইলারের সতর্কবার্তা (warning)', 'Compiler warnings') : '✗ ' + L('কম্পাইল এরর: প্রোগ্রাম চালানো যায়নি', 'Compile error: the program did not run');
    const pre = document.createElement('pre'); colorErr(pre, r.cmsg.trim());
    box.append(head, pre);
    if (!r.compiled) res.innerHTML = '';
    res.appendChild(box);
    if (o.onJump) pre.addEventListener('click', e => { const b = e.target.closest('.pgJump'); if (b) o.onJump(+b.dataset.l, +b.dataset.c); });
  }
  if (window.JUDGE) { const ex = JUDGE.explainRun(r, code, stdin); if (ex) res.insertAdjacentHTML('beforeend', ex); }
  res.classList.remove('fresh'); void res.offsetWidth; res.classList.add('fresh');
  return r;
}
/* ছোট "ইনপুট (stdin)" বক্স: কোড ব্লক আর প্র্যাকটিসের জন্য */
function stdinBox(host, init, onChange) {
  const d = document.createElement('details'); d.className = 'sin';
  d.innerHTML = '<summary>⌨ ' + L('ইনপুট (stdin) — scanf এখান থেকে পড়বে', 'Input (stdin): scanf reads from here') + '</summary><textarea spellcheck="false" rows="3" aria-label="' + L('প্রোগ্রামের ইনপুট', 'Program input') + '"></textarea>';
  const ta = d.querySelector('textarea'); ta.value = init || '';
  if (init) d.open = true;
  ta.addEventListener('input', () => onChange && onChange(ta.value));
  host.appendChild(d);
  return { get value() { return ta.value; }, set(v) { ta.value = v || ''; if (v) d.open = true; }, el: d, open() { d.open = true; } };
}
Object.assign(window.PG, { runShow, stdinBox });

/* ---------------- পুরো পেজ ---------------- */
function examples() {
  const out = [];
  CH.forEach(c => {
    const list = [];
    const walk = bs => (bs || []).forEach(b => { if (b.code && /\.c$/.test(b.code) && !b.norun) list.push([b.code, b.t || b.code]); if (b.tabs) b.tabs.forEach(t => walk(t[1])); });
    walk(c.b);
    if (c.prac && c.prac.sol && /\.c$/.test(c.prac.sol)) list.push([c.prac.sol, L('সমাধান: নিজে করুন', 'Solution: try it yourself')]);
    if (list.length) out.push([c.t, list]);
  });
  return out;
}
const INKEY = DRAFT + '-in';

window.openPlayground = function (param) {
  const view = document.getElementById('view');
  const ex = examples();
  view.innerHTML =
  '<section class="pg">' +
   '<div class="pgHead"><p class="pgKick">' + L('হাতে-কলমে', 'Hands-on') + '</p><h1>' + L('সি প্লেগ্রাউন্ড', 'C Playground') + '</h1><p class="pgSub">' +
     L('এখানেই সি কোড লিখুন আর চালান। কোড কম্পাইল হয় আসল gcc 13 কম্পাইলারে (-Wall -Wextra চালু), তাই এরর, সতর্কবার্তা আর আউটপুট সবই আসল। ভুল হলে নিচে বাংলায় ব্যাখ্যা পাবেন: কী ভুল, কেন, আর কীভাবে ঠিক করবেন।',
       'Write and run C right here. Your code is compiled by the real gcc 13 compiler (with -Wall -Wextra), so the errors, warnings and output are all real. When something goes wrong, you get an explanation below: what is wrong, why, and how to fix it.') + '</p></div>' +
   '<div class="pgBar">' +
    '<label class="pgSel"><span>' + L('উদাহরণ', 'Example') + '</span><select id="pgEx" aria-label="' + L('উদাহরণ বেছে নিন', 'Choose an example') + '"><option value="">' + L('স্বাগতম প্রোগ্রাম', 'Welcome program') + '</option>' +
      ex.map(([t, l]) => '<optgroup label="' + esc(t.replace(/<[^>]+>/g, '')) + '">' + l.map(([f, n]) => '<option value="' + esc(f) + '">' + esc(n) + '</option>').join('') + '</optgroup>').join('') + '</select></label>' +
    '<div class="pgSeg" role="group" aria-label="' + L('অপটিমাইজেশন', 'Optimization') + '"><button type="button" data-m="debug" class="on" title="-O0 -g">-O0</button><button type="button" data-m="release" title="-O2">-O2</button></div>' +
    '<div class="pgActs"><button type="button" id="pgFmt">✨ ' + L('সাজাও', 'Format') + '</button><button type="button" id="pgShare">🔗 ' + L('শেয়ার', 'Share') + '</button><button type="button" id="pgReset">↺ ' + L('রিসেট', 'Reset') + '</button>' +
    '<a id="pgCE" class="pgExtB" target="_blank" rel="noopener" title="' + L('একই কোড Compiler Explorer (godbolt.org)-এ খুলুন: অ্যাসেম্বলিও দেখা যায়', 'Open the same code on Compiler Explorer (godbolt.org): you can see the assembly too') + '">Compiler Explorer ↗</a>' +
    '<button type="button" id="pgRun" class="pgRun"><span class="pgPlay" aria-hidden="true"></span><span id="pgRunT">' + L('চালান', 'Run') + '</span><kbd>Ctrl ↵</kbd></button></div>' +
   '</div>' +
   '<div class="pgWork">' +
    '<div class="pgWin pgEd">' +
     '<div class="pgTop"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="tab">main.c</span><span class="pgEdn">gcc 13 · C17</span><span class="pgPos" id="pgPos"></span></div>' +
     '<div id="pgEdHost" class="pgBig"></div>' +
    '</div>' +
    '<div class="pgSide">' +
     '<div class="pgWin pgIn"><div class="pgTop"><span class="pgInT">⌨ ' + L('ইনপুট (stdin)', 'Input (stdin)') + '</span><span class="pgHint">' + L('scanf / getchar এখান থেকে পড়ে', 'scanf / getchar read from here') + '</span></div>' +
      '<textarea id="pgStdin" spellcheck="false" aria-label="' + L('প্রোগ্রামের ইনপুট', 'Program input') + '"></textarea></div>' +
     '<div class="pgWin pgOut">' +
      '<div class="pgTop"><div class="pgTabs" role="tablist"><button type="button" role="tab" data-t="out" class="on">' + L('আউটপুট', 'Output') + '</button><button type="button" role="tab" data-t="err">' + L('কম্পাইলার', 'Compiler') + ' <b id="pgErrN"></b></button></div><span class="pgStat" id="pgStat" aria-live="polite"><i></i><span>' + L('প্রস্তুত', 'Ready') + '</span></span></div>' +
      '<div class="pgOutBody"><div id="pgOutP" class="pgPane res"></div><pre id="pgErrP" class="pgPane" hidden></pre></div>' +
     '</div>' +
    '</div>' +
   '</div>' +
   '<div class="pgTips"><span><kbd>Ctrl</kbd>+<kbd>Enter</kbd> ' + L('চালান', 'run') + '</span><span><kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> ' + L('ইন্ডেন্ট', 'indent') + '</span><span><kbd>Ctrl</kbd>+<kbd>/</kbd> ' + L('কমেন্ট', 'comment') + '</span><span>' +
     L('<code>&lt;math.h&gt;</code> লিংক করা আছে (-lm)', '<code>&lt;math.h&gt;</code> is linked (-lm)') + '</span><span>' + L('প্রতিবার চালাতে ২-৫ সেকেন্ড লাগে (দূরের সার্ভার)', 'Each run takes 2-5 seconds (a remote server)') + '</span></div>' +
  '</section>';

  const $ = id => document.getElementById(id);
  const outP = $('pgOutP'), errP = $('pgErrP'), stat = $('pgStat'), errN = $('pgErrN'), sin = $('pgStdin');
  let mode = 'debug', base = WELCOME, baseIn = WELCOME_IN, busy = false;
  const ed = editor($('pgEdHost'), {
    onPos: (l, c) => { const e = $('pgPos'); if (e) e.textContent = L('লাইন ', 'Ln ') + bn(l) + L(', কলাম ', ', Col ') + bn(c); },
    onChange: v => st(DRAFT, v), onRun: () => run(), onSave: () => { st(DRAFT, ed.value); toast(L('সংরক্ষিত ✓', 'Saved ✓')); }
  });
  sin.addEventListener('input', () => st(INKEY, sin.value));
  sin.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); } });
  const setCE = () => { $('pgCE').href = extUrl(ed.value, sin.value); };
  ['pointerdown', 'focus', 'click'].forEach(e => $('pgCE').addEventListener(e, setCE));

  let toastT;
  function toast(t) { const sp = stat.querySelector('span'); const old = sp.dataset.k || sp.textContent; sp.dataset.k = old; sp.textContent = t; clearTimeout(toastT); toastT = setTimeout(() => { sp.textContent = sp.dataset.k; delete sp.dataset.k; }, 1500); }
  function status(kind, text) { stat.className = 'pgStat ' + kind; const sp = stat.querySelector('span'); sp.textContent = text; delete sp.dataset.k; }
  function tab(t) { document.querySelectorAll('.pgTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); outP.hidden = t !== 'out'; errP.hidden = t !== 'err'; }
  document.querySelector('.pgTabs').onclick = e => { const b = e.target.closest('button'); if (b) tab(b.dataset.t); };
  errP.addEventListener('click', e => { const b = e.target.closest('.pgJump'); if (b) ed.jump(+b.dataset.l, +b.dataset.c); });

  async function run() {
    if (busy) return; busy = true;
    const code = ed.value;
    if (needsInput(code) && !sin.value.trim()) { sin.classList.add('need'); setTimeout(() => sin.classList.remove('need'), 2400); }
    $('pgRun').classList.add('busy'); $('pgRunT').textContent = L('চলছে…', 'Running…');
    status('run', L('কম্পাইল ও রান হচ্ছে…', 'Compiling and running…'));
    outP.innerHTML = '<span class="dim">$ gcc main.c -o main && ./main</span>'; errP.textContent = ''; errN.textContent = '';
    const t0 = performance.now();
    try {
      const r = await runShow(outP, code, sin.value, { mode, onJump: (l, c) => ed.jump(l, c) });
      outP.insertAdjacentHTML('afterbegin', '<span class="dim">$ gcc main.c -o main && ./main' + (sin.value.trim() ? ' &lt; input.txt' : '') + '</span>\n');
      if (!r) { status('bad', L('সার্ভারে পৌঁছানো যায়নি', 'Server unreachable')); tab('out'); return; }
      const sec = ((performance.now() - t0) / 1000).toFixed(1);
      const n = colorErr(errP, r.cmsg.trim() || L('কোনো এরর বা সতর্কবার্তা নেই। 👍', 'No errors or warnings. 👍'));
      const warns = (r.cmsg.match(/: warning:/g) || []).length;
      errN.textContent = n ? bn(n) : warns ? bn(warns) : ''; errN.className = n ? 'e' : warns ? 'w' : '';
      const sm = runSummary(r);
      status(sm.kind, sm.text + (sm.kind === 'ok' ? ' · ' + bn(sec) + L(' সেকেন্ড', 's') + (warns ? ' · ⚠ ' + bn(warns) : '') : ''));
      tab('out');
    } finally {
      busy = false; $('pgRun').classList.remove('busy'); $('pgRunT').textContent = L('চালান', 'Run');
      const ow = document.querySelector('.pgOut'), rc = ow.getBoundingClientRect();
      if (rc.top > innerHeight - 120) ow.scrollIntoView({ behavior: REDUCE.matches ? 'auto' : 'smooth', block: 'nearest' });
    }
  }
  $('pgRun').onclick = run;
  $('pgFmt').onclick = async () => {
    status('run', L('সাজানো হচ্ছে…', 'Formatting…'));
    try {
      const f = await format(ed.value);
      ed.insert(f.replace(/\s+$/, '') + '\n', 0, ed.value.length); st(DRAFT, ed.value); status('ok', '✓ ' + L('clang-format দিয়ে সাজানো হলো', 'Formatted with clang-format'));
    } catch (err) { status('bad', L('সাজানো যায়নি (সার্ভার বা সিনট্যাক্স সমস্যা)', 'Could not format (server or syntax problem)')); }
  };
  $('pgShare').onclick = async () => {
    const url = location.href.split('#')[0] + '#playground?c=' + b64e(ed.value) + (sin.value ? '&i=' + b64e(sin.value) : '');
    try { await navigator.clipboard.writeText(url); toast(L('লিংক কপি হয়েছে ✓', 'Link copied ✓')); } catch { history.replaceState(null, '', url); toast(L('ঠিকানা বারে লিংক আছে', 'The link is in the address bar')); }
  };
  $('pgReset').onclick = () => { ed.typeIn(base); st(DRAFT, base); sin.value = baseIn; st(INKEY, baseIn); toast(L('শুরুর অবস্থায় ফিরল', 'Back to the start')); };
  document.querySelector('.pgSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.m; document.querySelectorAll('.pgSeg button').forEach(x => x.classList.toggle('on', x === b)); };
  const load = (f, label) => getCode(f).then(src => {
    base = src; baseIn = (window.EXB && EXB.out[f] && EXB.out[f].i) || ''; ed.typeIn(src); st(DRAFT, src); sin.value = baseIn; st(INKEY, baseIn);
    outP.innerHTML = '<span class="dim">' + esc(label) + L(' লোড হলো। ▶ চালান চাপুন।', ' loaded. Press ▶ Run.') + '</span>'; errP.textContent = ''; errN.textContent = ''; status('', L('প্রস্তুত', 'Ready')); tab('out');
  });
  $('pgEx').onchange = e => { const f = e.target.value; if (!f) { base = WELCOME; baseIn = WELCOME_IN; ed.typeIn(WELCOME); st(DRAFT, WELCOME); sin.value = WELCOME_IN; st(INKEY, WELCOME_IN); return; } load(f, e.target.selectedOptions[0].textContent); };

  const q = new URLSearchParams((param || '').replace(/^\?/, ''));
  outP.innerHTML = '<span class="dim">' + L('▶ চালান চাপলে আউটপুট এখানে আসবে।', 'Press ▶ Run and the output appears here.') + '</span>';
  if (q.get('c') && b64d(q.get('c')) !== null) { ed.typeIn(b64d(q.get('c'))); sin.value = (q.get('i') && b64d(q.get('i'))) || ''; }
  else if (q.get('f')) { const o = [...$('pgEx').options].find(x => x.value === q.get('f')); if (o) o.selected = true; load(q.get('f'), o ? o.textContent : q.get('f')).catch(() => ed.typeIn(WELCOME)); }
  else { const d = st(DRAFT); if (d) { ed.set(d); sin.value = st(INKEY) || ''; } else { ed.typeIn(WELCOME); sin.value = WELCOME_IN; } }

  document.getElementById('mTitle').textContent = L('প্লেগ্রাউন্ড', 'Playground');
  document.title = L('সি প্লেগ্রাউন্ড · সি শেখার গাইড', 'C Playground · Learn C');
};
}
