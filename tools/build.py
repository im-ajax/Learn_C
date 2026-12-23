#!/usr/bin/env python3
"""Build the C course data.

src/*.c  -> ex/*.c (Bangla comments), ex_en/*.c (English comments), ex/out.json (real gcc output),
            ex/bundle.js + ex_en/bundle.js (so the site works from file:// too)
sol/*.c  -> gen/judge.js : window.JT = {id: {t: [[input, expected_output], ...], s: [bn_solution, en_solution]}}

Bilingual comments:  // বাংলা লেখা || English text     (split on the first " || " inside a // comment)
Directives (removed from the shown code):
  //@in <line>    one line of stdin (repeat for more lines)
  //@err          this example must FAIL to compile; its gcc message is the "output"
  //@warn         warnings are expected (otherwise any warning fails the build)
  //@norun        compile only
  //@args a b c   command-line arguments
  //@file name=text   create a file (\\n for newlines) in the working dir before running
Solutions: /*@tests ... @*/ block, tests separated by a line '---';
           optional /*@gen ... @*/ python that appends strings to the list `tests`.
"""
import json, os, re, subprocess, sys, tempfile, shutil, random, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FLAGS = ['-std=gnu17', '-Wall', '-Wextra', '-O0']


def split_comment(line):
    """Return index of the // that starts a comment (not inside a string/char), or -1."""
    i, n, q = 0, len(line), None
    while i < n:
        c = line[i]
        if q:
            if c == '\\':
                i += 2; continue
            if c == q:
                q = None
        else:
            if c in '"\'':
                q = c
            elif line.startswith('//', i):
                return i
            elif line.startswith('/*', i):
                j = line.find('*/', i + 2)
                if j < 0:
                    return -1
                i = j + 2; continue
        i += 1
    return -1


def localize(src, lang):
    out = []
    for line in src.split('\n'):
        k = split_comment(line)
        if k >= 0 and ' || ' in line[k:]:
            body = line[k + 2:]
            bn, en = body.split(' || ', 1)
            txt = bn if lang == 'bn' else ' ' + en.strip()
            line = (line[:k] + '//' + txt).rstrip()
        out.append(line)
    return '\n'.join(out)


def directives(src):
    d = {'in': [], 'err': False, 'warn': False, 'norun': False, 'args': [], 'files': {}}
    keep = []
    for line in src.split('\n'):
        m = re.match(r'\s*//@(\w+)\s?(.*)$', line)
        if m:
            k, v = m.group(1), m.group(2)
            if k == 'in': d['in'].append(v)
            elif k == 'args': d['args'] = v.split()
            elif k == 'file':
                name, _, text = v.partition('=')
                d['files'][name.strip()] = text.encode().decode('unicode_escape')
            elif k in ('err', 'warn', 'norun'): d[k] = True
            else: raise SystemExit('unknown directive ' + k)
            continue
        keep.append(line)
    while keep and not keep[0].strip():
        keep.pop(0)
    return '\n'.join(keep).rstrip() + '\n', d


def tidy(msg, path):
    msg = msg.replace(path, 'main.c')
    msg = re.sub(r'/tmp/[\w/.-]+?/(main|prog)\.c', 'main.c', msg)
    msg = re.sub(r'/usr/bin/ld: /tmp/[^\n]*\.o: ', '/usr/bin/ld: main.o: ', msg)
    msg = re.sub(r'/tmp/cc\w+\.o', 'main.o', msg)
    return msg.rstrip() + '\n'


def compile_run(code, stdin='', args=(), files=None, run=True, timeout=10, line_buf=False):
    d = tempfile.mkdtemp()
    try:
        p = os.path.join(d, 'main.c')
        open(p, 'w').write(code)
        env = dict(os.environ, LC_ALL='C', LANG='C')
        c = subprocess.run(['gcc', *FLAGS, 'main.c', '-o', 'main', '-lm'], cwd=d, capture_output=True, text=True, env=env)
        msg = tidy(c.stderr, p) if c.stderr else ''
        if c.returncode != 0:
            return {'ok': False, 'cmsg': msg}
        if not run:
            return {'ok': True, 'cmsg': msg, 'out': ''}
        for name, text in (files or {}).items():
            open(os.path.join(d, name), 'w').write(text)
        cmd = (['stdbuf', '-oL'] if line_buf else []) + ['./main', *args]
        r = subprocess.run(cmd, cwd=d, input=stdin, stdout=subprocess.PIPE, stderr=subprocess.STDOUT if line_buf else subprocess.PIPE, text=True, timeout=timeout, env=env)
        out = r.stdout
        if r.returncode < 0:
            out += {-11: 'Segmentation fault (core dumped)\n', -8: 'Floating point exception (core dumped)\n', -6: 'Aborted (core dumped)\n'}.get(r.returncode, 'killed by signal %d\n' % -r.returncode)
        elif r.stderr:
            out += r.stderr
        r.stderr = r.stderr or ''
        return {'ok': True, 'cmsg': msg, 'out': out, 'code': r.returncode, 'stderr': r.stderr}
    finally:
        shutil.rmtree(d, ignore_errors=True)


def build_examples(only=None):
    src_dir = os.path.join(ROOT, 'src')
    os.makedirs(os.path.join(ROOT, 'ex'), exist_ok=True)
    os.makedirs(os.path.join(ROOT, 'ex_en'), exist_ok=True)
    outp = os.path.join(ROOT, 'ex', 'out.json')
    OUT = json.load(open(outp)) if os.path.exists(outp) else {}
    errors = []
    names = sorted(f for f in os.listdir(src_dir) if f.endswith(('.c', '.h', '.txt')))
    for f in names:
        raw = open(os.path.join(src_dir, f), encoding='utf-8').read()
        body, d = directives(raw)
        bn_code, en_code = localize(body, 'bn'), localize(body, 'en')
        open(os.path.join(ROOT, 'ex', f), 'w', encoding='utf-8').write(bn_code)
        open(os.path.join(ROOT, 'ex_en', f), 'w', encoding='utf-8').write(en_code)
        if not f.endswith('.c'):
            continue
        if only and not any(o in f for o in only) and f in OUT:
            continue
        stdin = '\n'.join(d['in']) + ('\n' if d['in'] else '')
        r = compile_run(en_code, stdin, d['args'], d['files'], run=not d['norun'], line_buf=True)
        rb = compile_run(bn_code, stdin, d['args'], d['files'], run=False) if (d['err'] or d['warn']) and bn_code != en_code else None
        if d['err']:
            if r['ok']:
                errors.append(f + ': expected a compile error but it compiled')
            OUT[f] = {'o': r['cmsg'], 'err': 1}
            if rb and rb['cmsg'] != r['cmsg']:
                OUT[f]['ob'] = rb['cmsg']
            continue
        if not r['ok']:
            errors.append(f + ': compile error\n' + r['cmsg']); continue
        if r['cmsg'] and not d['warn']:
            errors.append(f + ': unexpected warnings\n' + r['cmsg'])
        if d['norun']:
            OUT.pop(f, None); continue
        o = {'o': r['out']}
        if d['warn'] and r['cmsg']:
            o['w'] = r['cmsg']
            if rb and rb['cmsg'] != r['cmsg']:
                o['wb'] = rb['cmsg']
        if stdin:
            o['i'] = stdin
        if d['args']:
            o['a'] = ' '.join(d['args'])
        OUT[f] = o
    for k in list(OUT):
        if k not in names:
            del OUT[k]
    json.dump(OUT, open(outp, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
    for lang, dr in (('bn', 'ex'), ('en', 'ex_en')):
        code = {f: open(os.path.join(ROOT, dr, f), encoding='utf-8').read() for f in names}
        js = 'window.EXB=' + json.dumps({'code': code, 'out': OUT}, ensure_ascii=False, separators=(',', ':')) + ';\n'
        open(os.path.join(ROOT, dr, 'bundle.js'), 'w', encoding='utf-8').write(js)
    return errors, len(names)


def build_judge(only=None):
    sol_dir = os.path.join(ROOT, 'sol')
    os.makedirs(os.path.join(ROOT, 'gen'), exist_ok=True)
    cache_p = os.path.join(ROOT, 'gen', 'cache.json')
    cache = json.load(open(cache_p)) if os.path.exists(cache_p) else {}
    JT, errors = {}, []
    for f in sorted(os.listdir(sol_dir)):
        if not f.endswith('.c'):
            continue
        pid = f[:-2]
        raw = open(os.path.join(sol_dir, f), encoding='utf-8').read()
        h = hashlib.sha1(raw.encode()).hexdigest()
        if cache.get(pid, {}).get('h') == h:
            JT[pid] = cache[pid]['v']; continue
        tests = []
        m = re.search(r'/\*@tests\n(.*?)@\*/\n?', raw, re.S)
        if m:
            tests = [('' if t.strip() == '-' else t.strip('\n') + '\n') for t in re.split(r'\n---\n', '\n' + m.group(1).strip('\n') + '\n') if t.strip()]
            raw = raw.replace(m.group(0), '')
        g = re.search(r'/\*@gen\n(.*?)@\*/\n?', raw, re.S)
        if g:
            env = {'tests': tests, 'random': random.Random(pid)}
            exec(g.group(1), env)
            tests = [t if (t == '' or t.endswith('\n')) else t + '\n' for t in env['tests']]
            raw = raw.replace(g.group(0), '')
        body, d = directives(raw)
        bn_s, en_s = localize(body, 'bn'), localize(body, 'en')
        if not tests:
            errors.append(pid + ': no tests'); continue
        pairs = []
        for t in tests:
            r = compile_run(en_s, t)
            if not r['ok']:
                errors.append(pid + ': solution does not compile\n' + r['cmsg']); break
            if r['cmsg']:
                errors.append(pid + ': solution has warnings\n' + r['cmsg']); break
            if r.get('code'):
                errors.append(pid + ': solution failed on test\n' + t + '\n' + r['out']); break
            if len(r['out']) > 12000:
                errors.append(pid + ': output too long'); break
            pairs.append([t, r['out']])
        else:
            JT[pid] = {'t': pairs, 's': [bn_s, en_s]}
            cache[pid] = {'h': h, 'v': JT[pid]}
    json.dump(cache, open(cache_p, 'w'), ensure_ascii=False)
    # বড় টেস্ট (ইনপুট+আউটপুট > 8000 অক্ষর) আলাদা ফাইলে: জমা দিলে তবেই লোড হয়
    # big tests (input+output > 8000 chars) go to separate files, loaded only on submit
    big_dir = os.path.join(ROOT, 'gen', 'big')
    shutil.rmtree(big_dir, ignore_errors=True); os.makedirs(big_dir)
    OUT = {}
    for pid, v in JT.items():
        small = [p for p in v['t'] if len(p[0]) + len(p[1]) <= 8000]
        big = [p for p in v['t'] if len(p[0]) + len(p[1]) > 8000]
        OUT[pid] = dict(v, t=small)
        if big:
            OUT[pid]['b'] = len(big)
            open(os.path.join(big_dir, pid + '.js'), 'w', encoding='utf-8').write(
                '(window.JTB=window.JTB||{})[' + json.dumps(pid) + ']=' + json.dumps(big, separators=(',', ':')) + ';\n')
    open(os.path.join(ROOT, 'gen', 'judge.js'), 'w', encoding='utf-8').write('window.JT=' + json.dumps(OUT, ensure_ascii=False, separators=(',', ':')) + ';\n')
    return errors, len(JT)


if __name__ == '__main__':
    only = sys.argv[1:] or None
    e1, n1 = build_examples(only)
    e2, n2 = build_judge(only)
    for e in e1 + e2:
        print('ERROR', e)
    print('examples:', n1, 'problems:', n2, 'errors:', len(e1 + e2))
    sys.exit(1 if e1 + e2 else 0)
