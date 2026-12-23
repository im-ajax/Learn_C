// Node test: evaluate judge.js with a fake PG.exec that uses local gcc
const fs = require('fs'), cp = require('child_process'), os = require('os'), path = require('path');
global.window = global; global.LANG = 'en'; global.L = (b, e) => e; global.bn = x => String(x);
global.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
global.document = { createElement: () => ({ innerHTML: '' }) };
global.PG = {
  needsInput: c => /scanf|getchar/.test(c), colorErr: (el, t) => { el.innerHTML = t; },
  exec: async (code, o = {}) => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'jt'));
    fs.writeFileSync(d + '/prog.c', code);
    const flags = ['-std=gnu17', '-Wall', '-Wextra', '-O0', ...(o.flags || []), d + '/prog.c', '-o', d + '/a', '-lm'];
    const c = cp.spawnSync('gcc', flags, { encoding: 'utf8' });
    const cmsg = (c.stderr || '').replace(new RegExp(d + '/prog\\.c', 'g'), 'main.c').replace(/__user_main/g, 'main');
    if (c.status !== 0) return { compiled: false, cmsg, stdout: '', stderr: '', exit: null, signal: null };
    const r = cp.spawnSync(d + '/a', [], { input: o.stdin || '', encoding: 'utf8', timeout: 20000 });
    return { compiled: true, cmsg, stdout: r.stdout, stderr: r.stderr, exit: r.status, signal: r.signal, ok: r.status === 0 };
  }
};
eval(fs.readFileSync(__dirname + '/../judge.js', 'utf8'));
module.exports = JUDGE;
if (require.main === module) (async () => {
  const tests = [['3 4\n', '7\n'], ['10 -2\n', '8\n'], ['2000000000 2000000000\n', '4000000000\n']];
  const cases = {
    ok: '#include <stdio.h>\nint main(void){long long a,b; scanf("%lld %lld",&a,&b); printf("%lld\\n",a+b); return 0;}',
    wa_int: '#include <stdio.h>\nint main(){int a,b; scanf("%d %d",&a,&b); printf("%d\\n",a+b);}',
    prompt: '#include <stdio.h>\nint main(){long long a,b; printf("Enter two numbers: "); scanf("%lld %lld",&a,&b); printf("Sum = %lld\\n",a+b);}',
    ce: '#include <stdio.h>\nint main(){int a,b\n scanf("%d %d",&a,&b); printf("%d\\n",a+b);}',
    noamp: '#include <stdio.h>\nint main(){int a,b; scanf("%d %d",a,b); printf("%d\\n",a+b);}',
    tle: '#include <stdio.h>\nint main(){int a; while(scanf("%d",&a)) {} }',
    fpe: '#include <stdio.h>\nint main(){int a,b; scanf("%d %d",&a,&b); printf("%d\\n",a/(b-b));}',
    voidmain: '#include <stdio.h>\n#define int long long\nvoid main(){int a,b; scanf("%lld %lld",&a,&b); printf("%lld\\n",a+b);}',
    globals: '#include <stdio.h>\nint cnt=0; long long a,b;\nint main(){ cnt++; scanf("%lld %lld",&a,&b); printf("%lld\\n",a+b+cnt-1);}',
    exitcall: '#include <stdio.h>\n#include <stdlib.h>\nint main(){long long a,b; scanf("%lld %lld",&a,&b); printf("%lld\\n",a+b); exit(0);}',
    nomain: '#include <stdio.h>\nint mian(){return 0;}',
    readconflict: '#include <stdio.h>\nint read(int x){return x;}\nint main(){long long a,b; scanf("%lld %lld",&a,&b); printf("%lld\\n",a+b);}',
  };
  for (const [k, c] of Object.entries(cases)) {
    const t0 = Date.now();
    const R = await JUDGE.judge({ id: 'x', samples: 1 }, c, { tests });
    console.log(k.padEnd(12), R.verdict, R.passed + '/' + R.total, R.mode || '', (Date.now() - t0) + 'ms', R.tests.map(t => t.v).join(','));
    if (R.verdict === 'WA') console.log('   hints:', JUDGE.whyWrong(R.tests.find(t => t.v === 'WA').got, R.tests.find(t => t.v === 'WA').exp, '', c, {}).map(h => h.t).join(' | '));
    if (R.verdict === 'CE') console.log('   ', JSON.stringify(R.cmsg.slice(0, 200)));
  }
})();
