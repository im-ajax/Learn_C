"""Wandbox emulator for tests: Playwright routes wandbox.org/api/compile.json here; real gcc does the work."""
import json, os, subprocess, tempfile, shutil, signal as S

SIGNAMES = {11: 'Segmentation fault', 8: 'Floating point exception', 6: 'Aborted', 9: 'Killed', 24: 'CPU time limit exceeded', 14: 'Alarm clock'}

def wandbox(body):
    req = json.loads(body)
    d = tempfile.mkdtemp()
    try:
        open(os.path.join(d, 'prog.c'), 'w').write(req.get('code', ''))
        flags = [x for x in req.get('compiler-option-raw', '').split('\n') if x]
        if 'warning' in req.get('options', ''):
            flags = ['-Wall', '-Wextra'] + flags
        link = [f for f in flags if f.startswith('-l') or f.startswith('-Wl')]
        flags = [f for f in flags if f not in link]
        env = dict(os.environ, LC_ALL='C', LANG='C')
        c = subprocess.run(['gcc', *flags, 'prog.c', '-o', 'prog.exe', *link], cwd=d, capture_output=True, text=True, env=env)
        out = {'compiler_error': c.stderr, 'compiler_message': c.stderr}
        if c.returncode != 0:
            out['status'] = '1'
            return json.dumps(out)
        args = [x for x in req.get('runtime-option-raw', '').split('\n') if x]
        try:
            r = subprocess.run(['./prog.exe', *args], cwd=d, input=req.get('stdin', ''), capture_output=True, text=True, timeout=8, env=env)
            out['program_output'] = r.stdout
            out['program_error'] = r.stderr
            if r.returncode < 0:
                out['signal'] = SIGNAMES.get(-r.returncode, 'Signal %d' % -r.returncode)
            else:
                out['status'] = str(r.returncode)
        except subprocess.TimeoutExpired as e:
            out['program_output'] = (e.stdout or b'').decode() if isinstance(e.stdout, bytes) else (e.stdout or '')
            out['signal'] = 'Killed'
        return json.dumps(out)
    finally:
        shutil.rmtree(d, ignore_errors=True)

def install(page, log=None, fail_ce=True):
    def handle(route):
        if log is not None: log.append(route.request.url)
        route.fulfill(status=200, content_type='application/json', headers={'Access-Control-Allow-Origin': '*'}, body=wandbox(route.request.post_data))
    page.route('https://wandbox.org/api/compile.json', handle)
    if fail_ce:
        page.route('https://godbolt.org/**', lambda r: r.abort())
