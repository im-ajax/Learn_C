/* Interactive labs + the home-page scene. Each LABS.x(el) fills its element. */
{
const q = (el, s) => el.querySelector(s);
const qa = (el, s) => el.querySelectorAll(s);

/* ---------- home scene: variables, addresses and a pointer ---------- */
window.HERO_SCENE = SC.hero;

window.LABS = {};
const pre = (id) => '<div class="term" id="' + id + '"></div>';

/* ---------- printf format lab ---------- */
function cfmt(spec, v) {
  const m = spec.match(/^%([-+ 0#]*)(\d*)(?:\.(\d+))?([lh]*)([diufFeEgGxXocs%])$/);
  if (!m) return '?';
  const [, fl, w, pr, , conv] = m;
  const left = fl.includes('-'), zero = fl.includes('0') && !left, plus = fl.includes('+'), alt = fl.includes('#');
  let s, num = Number(v), neg = false;
  switch (conv) {
    case '%': return '%';
    case 'd': case 'i': num = Math.trunc(num) | 0; neg = num < 0; s = String(Math.abs(num)); if (pr) s = s.padStart(+pr, '0'); break;
    case 'u': s = String((Math.trunc(num) >>> 0)); break;
    case 'x': case 'X': s = (Math.trunc(num) >>> 0).toString(16); if (conv === 'X') s = s.toUpperCase(); if (alt && num) s = (conv === 'X' ? '0X' : '0x') + s; break;
    case 'o': s = (Math.trunc(num) >>> 0).toString(8); if (alt) s = '0' + s; break;
    case 'f': case 'F': neg = num < 0; s = Math.abs(num).toFixed(pr === undefined ? 6 : +pr); break;
    case 'e': case 'E': { neg = num < 0; s = Math.abs(num).toExponential(pr === undefined ? 6 : +pr).replace(/e([+-])(\d)$/, 'e$10$2'); if (conv === 'E') s = s.toUpperCase(); break; }
    case 'g': case 'G': { neg = num < 0; const p = pr === undefined ? 6 : Math.max(1, +pr); s = String(+Math.abs(num).toPrecision(p)); break; }
    case 'c': s = String(v).length === 1 ? String(v) : String.fromCharCode(Math.trunc(num) & 255); break;
    case 's': s = String(v); if (pr !== undefined) s = s.slice(0, +pr); break;
  }
  const sign = neg ? '-' : plus && /[dieEfFgG]/.test(conv) ? '+' : '';
  let body = sign + s;
  const W = +w || 0;
  if (body.length < W) body = left ? body.padEnd(W) : zero && !/[cs]/.test(conv) ? sign + s.padStart(W - sign.length, '0') : body.padStart(W);
  return body;
}
LABS.fmt = el => {
  const specs = ['%d', '%5d', '%-5d', '%05d', '%+d', '%u', '%x', '%#X', '%o', '%f', '%.2f', '%8.3f', '%-8.1f|', '%e', '%g', '%c', '%s', '%10s', '%-10s|', '%.3s', '%%'];
  el.innerHTML = '<h4>' + L('হাতে-কলমে: printf ফরম্যাট খেলাঘর', 'Hands-on: the printf format playground') + '</h4><p style="margin:0">' + L('একটি ফরম্যাট বাছুন আর মান বদলান: দেখুন printf ঠিক কী প্রিন্ট করবে (ফাঁকা জায়গা · চিহ্ন দিয়ে দেখানো)।', 'Pick a format and change the value to see exactly what printf prints (spaces shown as ·).') + '</p>' +
    '<div class="ctl2"><select id="fS" aria-label="' + L('ফরম্যাট', 'Format') + '">' + specs.map(x => '<option>' + x + '</option>').join('') + '</select>' +
    '<input id="fV" value="42.5" aria-label="' + L('মান', 'Value') + '" style="width:150px"><span id="fN" class="dim"></span></div>' + pre('fO');
  const run = () => {
    const f = q(el, '#fS').value, raw = q(el, '#fV').value, sp = f.replace('|', '');
    const isStr = /[cs]$/.test(sp);
    const arg = isStr ? (sp.endsWith('c') ? "'" + (raw[0] || ' ') + "'" : '"' + raw + '"') : raw;
    const out = cfmt(sp, isStr ? (sp.endsWith('c') ? raw[0] || ' ' : raw) : raw) + (f.endsWith('|') ? '|' : '');
    q(el, '#fO').innerHTML = '<span class="cm">// printf("[' + esc(f) + ']\\n", ' + esc(arg) + ');</span>\n[' + esc(out).replace(/ /g, '<span style="color:#6b7380">·</span>') + ']';
    q(el, '#fN').textContent = /[diuxXo]$/.test(sp) && /\./.test(raw) ? L('(দশমিক কেটে int ধরা হয়েছে)', '(the fraction is cut: treated as int)') : '';
  };
  q(el, '#fS').onchange = run; q(el, '#fV').oninput = run; run();
};

/* ---------- type sizes ---------- */
LABS.sizes = el => {
  const T = [['char', 1, '-128', '127', '%c / %d'], ['unsigned char', 1, '0', '255', '%u'], ['short', 2, '-32,768', '32,767', '%hd'], ['int', 4, '-2,147,483,648', '2,147,483,647', '%d'], ['unsigned int', 4, '0', '4,294,967,295', '%u'],
    ['long', 8, '-9.22×10¹⁸', '9.22×10¹⁸', '%ld'], ['long long', 8, '-9,223,372,036,854,775,808', '9,223,372,036,854,775,807', '%lld'], ['float', 4, '±1.2×10⁻³⁸', '±3.4×10³⁸ (' + L('৬-৭ অঙ্ক নির্ভুল', '6-7 exact digits') + ')', '%f'], ['double', 8, '±2.2×10⁻³⁰⁸', '±1.8×10³⁰⁸ (' + L('১৫-১৬ অঙ্ক', '15-16 digits') + ')', '%f / %lf'], ['pointer (int *)', 8, '', L('একটি ঠিকানা', 'an address'), '%p']];
  el.innerHTML = '<h4>' + L('হাতে-কলমে: কোন টাইপ কত বড়? (৬৪-বিট লিনাক্স, gcc)', 'Hands-on: how big is each type? (64-bit Linux, gcc)') + '</h4><p style="margin:0">' + L('একটি টাইপে ক্লিক করুন: প্রতিটি ছোট ঘর ১ বাইট (৮ বিট)।', 'Click a type: each small cell is 1 byte (8 bits).') + '</p><div class="ctl2" id="zB">' + T.map((t, i) => '<button type="button" data-i="' + i + '"' + (i === 3 ? ' class="pri"' : '') + '>' + t[0] + '</button>').join('') + '</div><div id="zV"></div>';
  const show = i => {
    const t = T[i];
    qa(el, '#zB button').forEach(b => b.classList.toggle('pri', +b.dataset.i === i));
    q(el, '#zV').innerHTML = '<div style="display:flex;gap:4px;flex-wrap:wrap;margin:8px 0">' + Array.from({ length: t[1] }, (_, k) => '<span style="width:54px;height:44px;border-radius:8px;background:var(--pri2);border:2px solid var(--pri);display:grid;place-items:center;font:700 13px JetBrains Mono,monospace">' + L('বাইট ', 'byte ') + bn(k) + '</span>').join('') + '</div>' +
      '<p style="margin:4px 0"><b>sizeof(' + t[0].replace(/ \(.*/, '') + ') = ' + bn(t[1]) + '</b> ' + L('বাইট', 'bytes') + ' = ' + bn(t[1] * 8) + L(' বিট', ' bits') + (t[2] ? ' · ' + L('পরিসর: ', 'range: ') + t[2] + ' … ' + t[3] : ' · ' + t[3]) + ' · printf: <code>' + t[4] + '</code></p>';
  };
  q(el, '#zB').onclick = e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); };
  show(3);
};

/* ---------- int overflow ---------- */
LABS.overflow = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: int কখন উপচে পড়ে (overflow)?', 'Hands-on: when does an int overflow?') + '</h4><p style="margin:0">' + L('দুটি সংখ্যা গুণ করুন। int-এ (৩২ বিট) সর্বোচ্চ 2,147,483,647 ধরে; বেশি হলে সংখ্যা ঘুরে ঋণাত্মকে চলে যায়।', 'Multiply two numbers. An int (32 bits) holds at most 2,147,483,647; beyond that the number wraps around to negative.') + '</p>' +
    '<div class="ctl2"><input id="oA" type="number" value="50000" style="width:150px" aria-label="a"> × <input id="oB" type="number" value="50000" style="width:150px" aria-label="b"></div><div class="scroll"><table class="t" id="oT"></table></div>';
  const run = () => {
    const a = BigInt(Math.trunc(+q(el, '#oA').value || 0)), b = BigInt(Math.trunc(+q(el, '#oB').value || 0)), p = a * b;
    const i32 = BigInt.asIntN(32, p), i64 = BigInt.asIntN(64, p);
    const fit = p === i32;
    q(el, '#oT').innerHTML = '<tr><th>' + L('কোথায়', 'Where') + '</th><th>' + L('ফল', 'Result') + '</th><th>' + L('ঠিক?', 'Right?') + '</th></tr>' +
      '<tr><td>' + L('গণিতে', 'Real math') + '</td><td><code>' + p + '</code></td><td></td></tr>' +
      '<tr><td><code>int c = a * b;</code></td><td><code>' + i32 + '</code></td><td class="' + (fit ? 'yes' : 'no') + '">' + (fit ? L('হ্যাঁ', 'yes') : L('না: উপচে গেছে!', 'no: it overflowed!')) + '</td></tr>' +
      '<tr><td><code>long long c = (long long)a * b;</code></td><td><code>' + i64 + '</code></td><td class="' + (p === i64 ? 'yes' : 'no') + '">' + (p === i64 ? L('হ্যাঁ', 'yes') : L('না', 'no')) + '</td></tr>';
  };
  q(el, '#oA').oninput = run; q(el, '#oB').oninput = run; run();
};

/* ---------- ++ / -- ---------- */
LABS.incdec = el => {
  const E = ['y = x++;', 'y = ++x;', 'y = x--;', 'y = --x;', 'y = x++ + 10;', 'y = ++x * 2;', 'x += 3;', 'x *= 2;', 'x %= 4;'];
  el.innerHTML = '<h4>' + L('হাতে-কলমে: x++ আর ++x এর পার্থক্য', 'Hands-on: x++ versus ++x') + '</h4><div class="ctl2"><label>x = <input id="iX" type="number" value="5" style="width:90px"></label><select id="iE">' + E.map(x => '<option>' + x + '</option>').join('') + '</select></div>' + pre('iO');
  const run = () => {
    let x = Math.trunc(+q(el, '#iX').value || 0); const e = q(el, '#iE').value, x0 = x; let y = null, why = '';
    switch (e) {
      case 'y = x++;': y = x; x++; why = L('আগে পুরনো মান (', 'First the OLD value (') + x0 + L(') y-তে যায়, তারপর x বাড়ে।', ') goes into y, then x grows.'); break;
      case 'y = ++x;': x++; y = x; why = L('আগে x বাড়ে, তারপর নতুন মান y-তে যায়।', 'First x grows, then the NEW value goes into y.'); break;
      case 'y = x--;': y = x; x--; why = L('আগে পুরনো মান y-তে, তারপর x কমে।', 'First the old value goes into y, then x shrinks.'); break;
      case 'y = --x;': x--; y = x; why = L('আগে x কমে, তারপর নতুন মান y-তে।', 'First x shrinks, then the new value goes into y.'); break;
      case 'y = x++ + 10;': y = x + 10; x++; why = L('হিসাবে x-এর পুরনো মান ব্যবহার হয়: ', 'The calculation uses x\'s old value: ') + x0 + ' + 10.'; break;
      case 'y = ++x * 2;': x++; y = x * 2; why = L('আগে x বাড়ে, তারপর গুণ: ', 'x grows first, then the multiply: ') + x + ' * 2.'; break;
      case 'x += 3;': x += 3; why = L('মানে x = x + 3', 'means x = x + 3'); break;
      case 'x *= 2;': x *= 2; why = L('মানে x = x * 2', 'means x = x * 2'); break;
      case 'x %= 4;': x = x % 4; why = L('মানে x = x % 4 (৪ দিয়ে ভাগশেষ)', 'means x = x % 4 (remainder after dividing by 4)'); break;
    }
    q(el, '#iO').innerHTML = '<span class="cm">// ' + L('আগে', 'before') + ': x = ' + x0 + '</span>\n' + esc(e) + '\n<span class="pr">x = ' + x + (y !== null ? ',  y = ' + y : '') + '</span>\n<span class="cm">// ' + esc(why) + '</span>';
  };
  q(el, '#iX').oninput = run; q(el, '#iE').onchange = run; run();
};

/* ---------- conditions / logic ---------- */
LABS.logic = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: শর্ত সত্য না মিথ্যা?', 'Hands-on: is the condition true or false?') + '</h4><p style="margin:0">' + L('সি-তে 0 মানে মিথ্যা, আর যেকোনো অশূন্য মান মানে সত্য। তুলনা করলে ফল আসে 1 (সত্য) বা 0 (মিথ্যা)।', 'In C, 0 means false and any non-zero value means true. A comparison gives 1 (true) or 0 (false).') + '</p>' +
    '<div class="ctl2"><label>a = <input id="lA" type="number" value="7" style="width:90px"></label><label>b = <input id="lB" type="number" value="3" style="width:90px"></label></div><div class="scroll"><table class="t" id="lT"></table></div>';
  const run = () => {
    const a = Math.trunc(+q(el, '#lA').value || 0), b = Math.trunc(+q(el, '#lB').value || 0), t = v => v ? '<span class="yes">1 (' + L('সত্য', 'true') + ')</span>' : '<span class="no">0 (' + L('মিথ্যা', 'false') + ')</span>';
    const R = [['a > b', a > b], ['a < b', a < b], ['a >= b', a >= b], ['a == b', a === b], ['a != b', a !== b], ['a > 0 && b > 0', a > 0 && b > 0], ['a > 5 || b > 5', a > 5 || b > 5], ['!a', !a], ['!(a == b)', !(a === b)], ['a % 2 == 0', a % 2 === 0], ['a && b', a && b]];
    q(el, '#lT').innerHTML = '<tr><th>' + L('শর্ত', 'Condition') + '</th><th>' + L('ফল', 'Result') + '</th></tr>' + R.map(([e, v]) => '<tr><td><code>' + esc(e) + '</code></td><td>' + t(v) + '</td></tr>').join('');
  };
  q(el, '#lA').oninput = run; q(el, '#lB').oninput = run; run();
};

/* ---------- loop tracer ---------- */
LABS.loop = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: for লুপ ধাপে ধাপে', 'Hands-on: a for loop step by step') + '</h4>' +
    '<div class="ctl2"><code>for (i = </code><input id="pS" type="number" value="1" style="width:70px"><code>; i </code><select id="pC"><option>&lt;</option><option selected>&lt;=</option><option>&gt;</option><option>&gt;=</option><option>!=</option></select><input id="pE" type="number" value="5" style="width:70px"><code>; i += </code><input id="pD" type="number" value="1" style="width:70px"><code>)  sum += i;</code></div>' + pre('pO');
  const run = () => {
    const s = Math.trunc(+q(el, '#pS').value || 0), c = q(el, '#pC').value, e = Math.trunc(+q(el, '#pE').value || 0), d = Math.trunc(+q(el, '#pD').value || 0);
    const ok = i => c === '<' ? i < e : c === '<=' ? i <= e : c === '>' ? i > e : c === '>=' ? i >= e : i !== e;
    let i = s, sum = 0, n = 0, lines = [];
    while (ok(i) && n < 40) { sum += i; n++; lines.push(L('ধাপ ', 'step ') + String(n).padStart(2) + ':  i = ' + String(i).padStart(4) + '   ' + L('শর্ত সত্য → sum = ', 'condition true → sum = ') + sum); i += d; }
    const inf = n >= 40;
    lines.push(inf ? '<span class="no">… ' + L('৪০ ধাপের পরেও থামেনি: এটা সম্ভবত অসীম লুপ! (i কখনো শর্ত মিথ্যা করে না)', 'still running after 40 steps: probably an infinite loop! (i never makes the condition false)') + '</span>' : '<span class="pr">i = ' + i + ': ' + L('শর্ত মিথ্যা → লুপ শেষ। মোট ', 'condition false → loop ends. Total ') + n + L(' বার চলেছে, sum = ', ' iterations, sum = ') + sum + '</span>');
    if (!n) lines.unshift('<span class="cm">// ' + L('শুরুতেই শর্ত মিথ্যা, তাই বডি একবারও চলেনি।', 'The condition is false at the start, so the body never runs.') + '</span>');
    q(el, '#pO').innerHTML = lines.join('\n');
  };
  qa(el, 'input,select').forEach(x => x.oninput = run); run();
};

/* ---------- switch fall-through ---------- */
LABS.switch = el => {
  const C = [1, 2, 3];
  el.innerHTML = '<h4>' + L('হাতে-কলমে: switch আর break', 'Hands-on: switch and break') + '</h4><p style="margin:0">' + L('মান বাছুন, আর কোন case-এ break আছে তা টিক দিন। break না থাকলে পরের case-এও "গড়িয়ে পড়ে" (fall-through)।', 'Choose a value and tick which cases have break. Without break, execution "falls through" into the next case.') + '</p>' +
    '<div class="ctl2"><label>day = <select id="sV"><option>1</option><option selected>2</option><option>3</option><option>7</option></select></label>' + C.map(c => '<label><input type="checkbox" data-c="' + c + '" checked> case ' + c + ' break</label>').join('') + '</div>' + pre('sO');
  const run = () => {
    const v = +q(el, '#sV').value, br = {}; qa(el, '[data-c]').forEach(x => br[x.dataset.c] = x.checked);
    const names = { 1: 'Sat', 2: 'Sun', 3: 'Mon' };
    let code = 'switch (day) {\n', on = false, out = '';
    C.forEach(c => {
      if (c === v) on = true;
      code += '  case ' + c + ': printf("' + names[c] + '\\n");' + (br[c] ? ' break;' : '   <span class="cm">// ' + L('break নেই!', 'no break!') + '</span>') + (on ? '  <span class="pr">◀ ' + L('চলছে', 'runs') + '</span>' : '') + '\n';
      if (on) { out += names[c] + '\n'; if (br[c]) on = false; }
    });
    const def = !C.includes(v) || on;
    code += '  default: printf("Other\\n");' + (def ? '  <span class="pr">◀ ' + L('চলছে', 'runs') + '</span>' : '') + '\n}';
    if (def) out += 'Other\n';
    q(el, '#sO').innerHTML = code + '\n\n<span class="cm">// ' + L('আউটপুট', 'output') + ':</span>\n' + esc(out);
  };
  q(el, '#sV').onchange = run; qa(el, '[data-c]').forEach(x => x.onchange = run); run();
};

/* ---------- array memory ---------- */
LABS.array = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: অ্যারে মেমরিতে কেমন দেখায়', 'Hands-on: what an array looks like in memory') + '</h4><p style="margin:0"><code>int a[6] = {10, 20, 30, 40, 50, 60};</code> ' + L('প্রতিটি int ৪ বাইট, ঘরগুলো পাশাপাশি। ইনডেক্স বদলান:', 'Each int is 4 bytes and the cells sit side by side. Change the index:') + '</p>' +
    '<div class="ctl2"><label>i = <input id="aI" type="range" min="-1" max="7" value="2" style="width:200px"></label><b id="aL"></b></div><div id="aV" style="display:flex;flex-wrap:wrap;gap:4px"></div><p id="aT" style="margin:8px 0 0"></p>';
  const A = [10, 20, 30, 40, 50, 60];
  const run = () => {
    const i = +q(el, '#aI').value; q(el, '#aL').textContent = 'a[' + i + ']';
    q(el, '#aV').innerHTML = [-1, 0, 1, 2, 3, 4, 5, 6, 7].map(k => { const inside = k >= 0 && k < 6, on = k === i; return '<div style="width:74px;text-align:center;opacity:' + (inside ? 1 : .55) + '"><div style="height:52px;border-radius:10px;display:grid;place-items:center;font:800 18px JetBrains Mono,monospace;border:2px ' + (inside ? 'solid' : 'dashed') + ' ' + (on ? (inside ? 'var(--ok)' : 'var(--bad)') : 'var(--line)') + ';background:' + (on ? (inside ? 'var(--ok2)' : 'var(--bad2)') : 'var(--bg)') + '">' + (inside ? A[k] : '?') + '</div><small style="font:12px JetBrains Mono,monospace">' + (inside ? '[' + k + ']' : L('বাইরে', 'outside')) + '<br>@' + (1000 + 4 * k) + '</small></div>'; }).join('');
    q(el, '#aT').innerHTML = i >= 0 && i < 6 ? '<span class="yes">a[' + i + '] = ' + A[i] + '</span> · ' + L('ঠিকানা = শুরু + i × 4 = 1000 + ', 'address = start + i × 4 = 1000 + ') + i + ' × 4 = ' + (1000 + 4 * i) : '<span class="no">' + L('a[' + i + '] অ্যারের সীমার বাইরে! সি বাধা দেয় না: অন্য কারো মেমরি পড়বে/লিখবে, ফল আবর্জনা বা ক্র্যাশ (undefined behavior)।', 'a[' + i + '] is outside the array! C does not stop you: it reads/writes someone else\'s memory, giving garbage or a crash (undefined behavior).') + '</span>';
  };
  q(el, '#aI').oninput = run; run();
};

/* ---------- string and \0 ---------- */
LABS.string = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: স্ট্রিং আর \\0', 'Hands-on: a string and its \\0') + '</h4><div class="ctl2"><code>char s[</code><input id="gN" type="number" value="10" min="1" max="24" style="width:70px"><code>] = "</code><input id="gS" value="Hello" maxlength="22" style="width:170px" aria-label="text"><code>";</code></div><div id="gV" style="display:flex;flex-wrap:wrap;gap:3px"></div><p id="gT" style="margin:8px 0 0"></p>';
  const run = () => {
    const n = Math.max(1, Math.min(24, +q(el, '#gN').value || 1)), s = q(el, '#gS').value, ok = s.length + 1 <= n;
    const cells = Array.from({ length: n }, (_, k) => k < s.length ? [s[k], s.charCodeAt(k), 'var(--pri2)'] : k === s.length ? ['\\0', 0, 'var(--ok2)'] : ['', 0, 'var(--bg)']);
    q(el, '#gV').innerHTML = cells.map((c, k) => '<div style="width:46px;text-align:center"><div style="height:44px;border-radius:8px;border:1.5px solid var(--line);background:' + c[2] + ';display:grid;place-items:center;font:700 16px JetBrains Mono,monospace">' + esc(c[0]) + '</div><small style="font:11px JetBrains Mono,monospace">[' + k + ']<br>' + (c[0] ? c[1] : '·') + '</small></div>').join('');
    q(el, '#gT').innerHTML = ok ? 'strlen(s) = <b>' + s.length + '</b> · sizeof(s) = <b>' + n + '</b> · ' + L('সবুজ ঘরের \\0 স্ট্রিংয়ের শেষ চিহ্ন; printf("%s") সেখানেই থামে। নিচের সংখ্যা ASCII কোড।', 'the green \\0 marks the end; printf("%s") stops there. The numbers below are ASCII codes.') : '<span class="no">' + L('জায়গা কম! "' + esc(s) + '" এর জন্য অন্তত ' + (s.length + 1) + 'টি ঘর লাগে (\\0 সহ)। gcc সতর্ক করবে, আর \\0 না থাকলে printf থামবে না।', 'Not enough room! "' + esc(s) + '" needs at least ' + (s.length + 1) + ' cells (with \\0). gcc warns, and without \\0 printf will not stop.') + '</span>';
  };
  q(el, '#gN').oninput = run; q(el, '#gS').oninput = run; run();
};

/* ---------- pointer lab ---------- */
LABS.pointer = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: পয়েন্টার নিয়ে খেলা', 'Hands-on: playing with a pointer') + '</h4><p style="margin:0"><code>int a[4] = {5, 8, 13, 21}; int x = 99; int *p = &a[0];</code></p>' +
    '<div class="ctl2"><button type="button" data-k="ax">p = &amp;x</button><button type="button" data-k="a0">p = a</button><button type="button" data-k="inc">p++</button><button type="button" data-k="dec">p--</button><button type="button" data-k="set">*p = *p * 2</button><button type="button" data-k="reset">' + L('রিসেট', 'Reset') + '</button></div><div id="ptV" style="display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end"></div>' + pre('ptO');
  let a, x, p, log;
  const reset = () => { a = [5, 8, 13, 21]; x = 99; p = 0; log = ['int *p = &a[0];']; };
  const addr = k => k === 'x' ? 2000 : 1000 + 4 * k;
  const val = () => p === 'x' ? x : p >= 0 && p < 4 ? a[p] : '??';
  const draw = () => {
    const cell = (k, v, name) => '<div style="text-align:center;width:78px"><div style="font:700 14px JetBrains Mono,monospace;color:var(--sky);height:22px">' + (p === k ? 'p ▼' : '') + '</div><div style="height:50px;border-radius:10px;border:2px solid ' + (p === k ? 'var(--sky)' : 'var(--line)') + ';background:' + (p === k ? 'var(--sky2)' : 'var(--bg)') + ';display:grid;place-items:center;font:800 18px JetBrains Mono,monospace">' + v + '</div><small style="font:11.5px JetBrains Mono,monospace">' + name + '<br>@' + addr(k) + '</small></div>';
    q(el, '#ptV').innerHTML = a.map((v, k) => cell(k, v, 'a[' + k + ']')).join('') + (p !== 'x' && (p < 0 || p > 3) ? cell(p, '??', L('বাইরে!', 'outside!')) : '') + '<div style="width:24px"></div>' + cell('x', x, 'x');
    const bad = p !== 'x' && (p < 0 || p > 3);
    q(el, '#ptO').innerHTML = log.slice(-5).map(esc).join('\n') + '\n<span class="pr">p = ' + (p === 'x' ? 2000 : addr(p)) + ',  *p = ' + val() + '</span>' + (bad ? '\n<span class="no">' + L('p এখন অ্যারের বাইরে দেখাচ্ছে: *p পড়া/লেখা undefined behavior!', 'p now points outside the array: reading/writing *p is undefined behavior!') + '</span>' : '') + (p !== 'x' && p >= 0 ? '\n<span class="cm">// ' + L('p++ ঠিকানা ১ নয়, sizeof(int) = ৪ বাইট বাড়ায়', 'p++ moves the address by sizeof(int) = 4 bytes, not 1') + '</span>' : '');
  };
  q(el, '.ctl2').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'reset') reset();
    else if (k === 'ax') { p = 'x'; log.push('p = &x;'); }
    else if (k === 'a0') { p = 0; log.push('p = a;   // = &a[0]'); }
    else if (k === 'inc') { if (p === 'x') { log.push(L('// x একটা একক ভেরিয়েবল: p++ করলে অজানা মেমরি', '// x is a single variable: p++ leads to unknown memory')); } else { p++; log.push('p++;'); } }
    else if (k === 'dec') { if (p !== 'x') { p--; log.push('p--;'); } }
    else if (k === 'set') { if (p === 'x') x *= 2; else if (p >= 0 && p < 4) a[p] *= 2; log.push('*p = *p * 2;'); }
    draw();
  };
  reset(); draw();
};

/* ---------- bitwise ---------- */
LABS.bits = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: বিট অপারেটর', 'Hands-on: bitwise operators') + '</h4><div class="ctl2"><label>a = <input id="bA" type="number" value="12" min="0" max="255" style="width:90px"></label><label>b = <input id="bB" type="number" value="10" min="0" max="255" style="width:90px"></label><label>n = <input id="bN" type="number" value="2" min="0" max="7" style="width:70px"></label></div>' + pre('bO');
  const b8 = v => ((v & 255) >>> 0).toString(2).padStart(8, '0').replace(/(\d{4})/, '$1 ');
  const run = () => {
    const a = (+q(el, '#bA').value || 0) & 255, b = (+q(el, '#bB').value || 0) & 255, n = Math.max(0, Math.min(7, +q(el, '#bN').value || 0));
    const R = [['a', a], ['b', b], ['a & b', a & b], ['a | b', a | b], ['a ^ b', a ^ b], ['~a  (8 bit)', ~a & 255], ['a << n', (a << n) & 255], ['a >> n', a >> n]];
    q(el, '#bO').innerHTML = R.map(([e, v], i) => (i === 2 ? '<span class="cm">' + '-'.repeat(34) + '</span>\n' : '') + e.padEnd(12) + b8(v) + '  = ' + String(v).padStart(3)).join('\n') + '\n<span class="cm">// ' + L('& দুটোই 1 হলে 1; | যেকোনো একটা 1 হলে 1; ^ আলাদা হলে 1; << বাঁয়ে সরানো = ×2ⁿ; >> ডানে = ÷2ⁿ', '& is 1 when both are 1; | when either is 1; ^ when they differ; << shifts left = ×2ⁿ; >> right = ÷2ⁿ') + '</span>';
  };
  qa(el, 'input').forEach(x => x.oninput = run); run();
};

/* ---------- struct padding ---------- */
LABS.padding = el => {
  const M = { char: 1, short: 2, int: 4, double: 8, 'char*': 8 };
  el.innerHTML = '<h4>' + L('হাতে-কলমে: struct-এর মাপ আর প্যাডিং', 'Hands-on: struct size and padding') + '</h4><p style="margin:0">' + L('মেম্বারের টাইপ আর ক্রম বদলান। প্রতিটি মেম্বার তার নিজের মাপের গুণিতক ঠিকানায় বসে, তাই মাঝে ফাঁকা (প্যাডিং) পড়ে।', 'Change the members\' types and order. Each member sits at an address that is a multiple of its own size, so gaps (padding) appear.') + '</p>' +
    '<div class="ctl2">' + [0, 1, 2].map(i => '<select data-i="' + i + '">' + Object.keys(M).map(k => '<option' + (['char', 'int', 'char'][i] === k ? ' selected' : '') + '>' + k + '</option>').join('') + '</select>').join('') + '</div><div id="dV" style="display:flex;flex-wrap:wrap;gap:2px"></div><p id="dT" style="margin:8px 0 0"></p>';
  const run = () => {
    const ts = [...qa(el, 'select')].map(s => s.value); let off = 0, cells = [], maxA = 1;
    ts.forEach((t, i) => { const sz = M[t]; maxA = Math.max(maxA, sz); while (off % sz) { cells.push(['pad']); off++; } for (let k = 0; k < sz; k++) cells.push([String.fromCharCode(97 + i), k === 0 ? t : '']); off += sz; });
    while (off % maxA) { cells.push(['pad']); off++; }
    q(el, '#dV').innerHTML = cells.map(c => '<span style="width:30px;height:38px;border-radius:5px;display:grid;place-items:center;font:700 12px JetBrains Mono,monospace;background:' + (c[0] === 'pad' ? 'repeating-linear-gradient(45deg,var(--steel2),var(--steel2) 4px,var(--line) 4px,var(--line) 8px)' : ['var(--pri2)', 'var(--sky2)', 'var(--ok2)'][c[0].charCodeAt(0) - 97]) + '">' + (c[0] === 'pad' ? '' : c[0]) + '</span>').join('');
    const raw = ts.reduce((s, t) => s + M[t], 0);
    q(el, '#dT').innerHTML = '<code>struct S { ' + ts.map((t, i) => t + ' ' + String.fromCharCode(97 + i) + ';').join(' ') + ' };</code><br>' + L('মেম্বারের মোট মাপ ', 'members total ') + raw + L(' বাইট, কিন্তু ', ' bytes, but ') + '<b>sizeof(struct S) = ' + off + '</b>' + (off > raw ? ' · ' + L('প্যাডিং ', 'padding ') + (off - raw) + L(' বাইট। বড় মেম্বার আগে রাখলে প্যাডিং কমে।', ' bytes. Putting bigger members first reduces padding.') : '');
  };
  qa(el, 'select').forEach(s => s.onchange = run); run();
};

/* ---------- recursion call stack ---------- */
LABS.recursion = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: রিকারশনের কল স্ট্যাক', 'Hands-on: the recursion call stack') + '</h4><p style="margin:0"><code>int fact(int n) { if (n &lt;= 1) return 1; return n * fact(n - 1); }</code></p><div class="ctl2"><label>n = <select id="rN">' + [1, 2, 3, 4, 5, 6].map(v => '<option' + (v === 4 ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></label><button type="button" id="rS" class="pri">▶| ' + L('এক ধাপ', 'One step') + '</button><button type="button" id="rR">↺</button></div><div id="rV" style="display:flex;flex-direction:column-reverse;gap:4px;max-width:420px"></div>' + pre('rO');
  let steps, k;
  const build = () => {
    const n = +q(el, '#rN').value; steps = []; const st = [];
    for (let i = n; i >= 1; i--) { st.push({ n: i }); steps.push({ st: st.map(x => ({ ...x })), msg: 'fact(' + i + ') ' + (i <= 1 ? L('বেস কেস: সরাসরি 1 ফেরত', 'base case: returns 1 directly') : L('ডাকে fact(', 'calls fact(') + (i - 1) + ')') }); }
    let r = 1;
    for (let i = 1; i <= n; i++) { r = i === 1 ? 1 : r * i; st.pop(); const s2 = st.map(x => ({ ...x })); if (s2.length) s2[s2.length - 1].got = r; steps.push({ st: s2, msg: 'fact(' + i + ') ' + L('ফেরত দিল ', 'returned ') + r + (i < n ? L(' → উপরের কলে যায়', ' → back to the caller') : L(' → main পেল উত্তর!', ' → main has the answer!')) }); }
    k = 0; draw();
  };
  const draw = () => {
    const s = steps[k];
    q(el, '#rV').innerHTML = '<div style="padding:6px 12px;border-radius:8px;background:var(--steel2);font:13px JetBrains Mono,monospace">main()</div>' + s.st.map((f, i) => '<div style="padding:6px 12px;border-radius:8px;background:' + (i === s.st.length - 1 ? 'var(--pri2)' : 'var(--bg)') + ';border:1.5px solid ' + (i === s.st.length - 1 ? 'var(--pri)' : 'var(--line)') + ';font:13px JetBrains Mono,monospace">fact(n = ' + f.n + ')' + (f.got ? '  → ' + f.n + ' * ' + f.got : '') + '</div>').join('');
    q(el, '#rO').innerHTML = L('ধাপ ', 'step ') + (k + 1) + '/' + steps.length + ': ' + esc(s.msg) + '\n<span class="cm">// ' + L('প্রতিটি কলের নিজের n থাকে স্ট্যাকের আলাদা ফ্রেমে।', 'Each call has its own n in its own stack frame.') + '</span>';
  };
  q(el, '#rS').onclick = () => { if (k < steps.length - 1) { k++; draw(); } };
  q(el, '#rR').onclick = build; q(el, '#rN').onchange = build; build();
};

/* ---------- ASCII ---------- */
LABS.ascii = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: char আসলে একটা সংখ্যা (ASCII)', 'Hands-on: a char is really a number (ASCII)') + '</h4><div class="ctl2"><label>' + L('অক্ষর', 'Character') + ' <input id="cC" value="A" maxlength="1" style="width:60px"></label><label>' + L('বা কোড', 'or code') + ' <input id="cN" type="number" value="65" min="32" max="126" style="width:90px"></label></div>' + pre('cO');
  const show = n => {
    n = Math.max(32, Math.min(126, n | 0)); const ch = String.fromCharCode(n);
    q(el, '#cO').innerHTML = "char c = '" + esc(ch) + "';\nprintf(\"%c %d\", c, c);   <span class=\"pr\">→ " + esc(ch) + ' ' + n + '</span>\n' +
      (/[a-z]/.test(ch) ? "c - 32 = '" + String.fromCharCode(n - 32) + "'   <span class=\"cm\">// toupper(c)</span>\n" : /[A-Z]/.test(ch) ? "c + 32 = '" + String.fromCharCode(n + 32) + "'   <span class=\"cm\">// tolower(c)</span>\n" : '') +
      (/[0-9]/.test(ch) ? "c - '0' = " + (n - 48) + '   <span class="cm">// ' + L('অঙ্ক অক্ষরকে সংখ্যায়', 'digit character to number') + '</span>\n' : '') +
      "c + 1 = '" + esc(String.fromCharCode(Math.min(126, n + 1))) + "' (" + (n + 1) + ')';
  };
  q(el, '#cC').oninput = e => { const c = e.target.value; if (c) { q(el, '#cN').value = c.charCodeAt(0); show(c.charCodeAt(0)); } };
  q(el, '#cN').oninput = e => { const n = +e.target.value; q(el, '#cC').value = String.fromCharCode(Math.max(32, Math.min(126, n))); show(n); };
  show(65);
};

/* ---------- integer division / cast ---------- */
LABS.divide = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: ভাগ, ভাগশেষ আর টাইপ কাস্ট', 'Hands-on: division, remainder and casts') + '</h4><div class="ctl2"><label>a = <input id="dA" type="number" value="7" style="width:90px"></label><label>b = <input id="dB" type="number" value="2" style="width:90px"></label></div><div class="scroll"><table class="t" id="dT"></table></div>';
  const run = () => {
    const a = Math.trunc(+q(el, '#dA').value || 0), b = Math.trunc(+q(el, '#dB').value || 0);
    const z = b === 0, f = v => z ? '<span class="no">' + L('শূন্য দিয়ে ভাগ: ক্র্যাশ!', 'division by zero: crash!') + '</span>' : v;
    const R = [['a / b', f(Math.trunc(a / b)), L('দুটোই int → ফলও int, দশমিক কেটে যায় (শূন্যের দিকে)', 'both int → int result, fraction cut (towards zero)')], ['a % b', f(a % b), L('ভাগশেষ; চিহ্ন a-এর মতো', 'remainder; takes a\'s sign')], ['(double)a / b', z ? 'inf' : (a / b).toFixed(6), L('একটাকে double করলেই আসল ভাগ', 'make one a double to get the real quotient')], ['a / 2.0', (a / 2).toFixed(6), L('2.0 double, তাই a-ও double হয়ে যায়', '2.0 is a double, so a is promoted too')], ['(int)(a * 1.0 / b + 0.5)', z ? '—' : Math.trunc(a / b + .5), L('কাছের পূর্ণসংখ্যায় রাউন্ড (ধনাত্মক হলে)', 'round to nearest (for positives)')]];
    q(el, '#dT').innerHTML = '<tr><th>' + L('রাশি', 'Expression') + '</th><th>' + L('ফল', 'Result') + '</th><th>' + L('কেন', 'Why') + '</th></tr>' + R.map(r => '<tr><td><code>' + esc(r[0]) + '</code></td><td><b>' + r[1] + '</b></td><td>' + r[2] + '</td></tr>').join('');
  };
  q(el, '#dA').oninput = run; q(el, '#dB').oninput = run; run();
};

/* ---------- scope: global / local / static ---------- */
LABS.scope = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: লোকাল, static আর গ্লোবাল ভেরিয়েবল', 'Hands-on: local, static and global variables') + '</h4><p style="margin:0"><code>int g = 0;  void f(void) { int a = 0; static int s = 0; a++; s++; g++; }</code></p><div class="ctl2"><button type="button" id="scC" class="pri">' + L('f() ডাকুন', 'Call f()') + '</button><button type="button" id="scR">↺</button></div>' + pre('scO');
  let n = 0, s = 0, g = 0, log = [];
  const draw = () => { q(el, '#scO').innerHTML = (log.length ? log.slice(-6).join('\n') : '<span class="cm">// ' + L('এখনো ডাকা হয়নি', 'not called yet') + '</span>') + '\n<span class="cm">// ' + L('a প্রতিবার নতুন করে 0 থেকে শুরু হয়; s আর g মনে রাখে। g সব ফাংশন থেকে দেখা যায়, s শুধু f-এর ভেতর থেকে।', 'a starts again from 0 every call; s and g remember. g is visible from every function, s only inside f.') + '</span>'; };
  q(el, '#scC').onclick = () => { n++; s++; g++; log.push(L('কল ', 'call ') + n + ':  a = 1   s = ' + s + '   g = ' + g); draw(); };
  q(el, '#scR').onclick = () => { n = s = g = 0; log = []; draw(); };
  draw();
};

/* ---------- malloc / free heap ---------- */
LABS.heap = el => {
  el.innerHTML = '<h4>' + L('হাতে-কলমে: malloc আর free', 'Hands-on: malloc and free') + '</h4><div class="ctl2"><label>n = <input id="hN" type="number" value="3" min="1" max="8" style="width:70px"></label><button type="button" id="hM" class="pri">p = malloc(n * sizeof(int))</button><button type="button" id="hF">free(p)</button><button type="button" id="hU">p[0] = 7</button><button type="button" id="hX">p = NULL</button></div><div id="hV" style="display:flex;flex-wrap:wrap;gap:4px;min-height:60px"></div>' + pre('hO');
  let blocks = [], p = null, msg = '';
  const draw = () => {
    q(el, '#hV').innerHTML = blocks.map((b, i) => '<div style="border:2px ' + (b.freed ? 'dashed var(--line)' : 'solid ' + (p === i ? 'var(--sky)' : 'var(--bad)')) + ';border-radius:10px;padding:4px;display:flex;gap:3px;opacity:' + (b.freed ? .5 : 1) + '">' + b.cells.map(c => '<span style="width:40px;height:40px;display:grid;place-items:center;background:var(--bg);border-radius:6px;font:700 13px JetBrains Mono,monospace">' + c + '</span>').join('') + '<small style="align-self:center;padding:0 4px">' + (b.freed ? L('ফেরত', 'freed') : p === i ? '◀ p' : L('হারানো! (leak)', 'lost! (leak)')) + '</small></div>').join('');
    const leak = blocks.filter((b, i) => !b.freed && i !== p).length;
    q(el, '#hO').innerHTML = esc(msg) + '\n<span class="' + (leak ? 'no' : 'pr') + '">' + (leak ? L('মেমরি লিক: ', 'Memory leak: ') + leak + L('টি ব্লকের ঠিকানা আর কারো কাছে নেই, কখনো free করা যাবে না।', ' block(s) no longer reachable, can never be freed.') : L('লিক নেই।', 'No leaks.')) + '</span>';
  };
  q(el, '#hM').onclick = () => { const n = Math.max(1, Math.min(8, +q(el, '#hN').value || 1)); blocks.push({ cells: Array(n).fill('?'), freed: false }); p = blocks.length - 1; msg = L('হিপ থেকে ', 'Got ') + n * 4 + L(' বাইট পাওয়া গেল। ভেতরে আবর্জনা (?) থাকে; calloc হলে 0।', ' bytes from the heap. They contain garbage (?); calloc would zero them.'); draw(); };
  q(el, '#hF').onclick = () => { if (p === null) msg = L('p NULL: free(NULL) কিছুই করে না (নিরাপদ)।', 'p is NULL: free(NULL) does nothing (safe).'); else if (blocks[p].freed) msg = L('ভুল! একই ব্লক দুবার free (double free): প্রোগ্রাম ক্র্যাশ করতে পারে।', 'Bug! The same block freed twice (double free): the program may crash.'); else { blocks[p].freed = true; msg = L('ফেরত দেওয়া হলো। কিন্তু p এখনো পুরনো ঠিকানা রাখে (dangling pointer): p = NULL করুন।', 'Returned. But p still holds the old address (a dangling pointer): set p = NULL.'); } draw(); };
  q(el, '#hU').onclick = () => { if (p === null) msg = L('NULL পয়েন্টারে লেখা: Segmentation fault!', 'Writing through NULL: Segmentation fault!'); else if (blocks[p].freed) msg = L('free করা মেমরিতে লেখা (use after free): undefined behavior!', 'Writing to freed memory (use after free): undefined behavior!'); else { blocks[p].cells[0] = 7; msg = 'p[0] = 7;'; } draw(); };
  q(el, '#hX').onclick = () => { p = null; msg = 'p = NULL;'; draw(); };
  draw();
};
}
