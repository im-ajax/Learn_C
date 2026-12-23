"""Smoke test: load pages, run code, judge a problem, run an exam. Usage: python3 tools/smoke.py [en|bn]"""
import sys, os, time, threading, http.server, socketserver, functools
sys.path.insert(0, os.path.dirname(__file__))
from playwright.sync_api import sync_playwright
import emu
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lang = sys.argv[1] if len(sys.argv) > 1 else 'en'
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = 'http://127.0.0.1:%d/index.html' % port
errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1280, 'height': 900})
    pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
    pg.on('console', lambda m: m.type == 'error' and errs.append('console: ' + m.text))
    emu.install(pg)
    pg.add_init_script("try{localStorage.setItem('c-bn-lang','%s')}catch(e){}" % lang)
    pg.goto(base + '#home'); pg.wait_for_timeout(800)
    print('title:', pg.title(), '| chapters:', pg.evaluate('CH.length'), '| problems:', pg.evaluate('EXAM.allProbs().length'))
    pg.screenshot(path='/tmp/s_home.png')
    for cid in pg.evaluate('CH.map(c=>c.id)'):
        pg.goto(base + '#' + cid); pg.wait_for_timeout(300)
    pg.goto(base + '#hello'); pg.wait_for_timeout(1200)
    # edit & run the first code block
    pg.click('.cb[data-f="hello_1.c"] .edit'); pg.wait_for_timeout(200)
    pg.click('.cb[data-f="hello_1.c"] .edit'); pg.wait_for_timeout(2500)
    print('run:', pg.inner_text('.cb[data-f="hello_1.c"] .res')[:80].replace('\n', ' | '))
    pg.screenshot(path='/tmp/s_hello.png', full_page=False)
    # playground
    pg.goto(base + '#playground'); pg.wait_for_timeout(4500)
    pg.click('#pgRun'); pg.wait_for_timeout(2500)
    print('playground:', pg.inner_text('#pgOutP')[:120].replace('\n', ' | '))
    pg.screenshot(path='/tmp/s_pg.png')
    # judge
    pg.goto(base + '#p/hello-3'); pg.wait_for_timeout(800)
    pg.evaluate("""() => { const ta = document.querySelector('.wb textarea'); ta.value = '#include <stdio.h>\\nint main(void){ printf("He said \\\\"100%% sure\\\\" and saved C:\\\\\\\\code\\\\\\\\main.c\\\\n"); return 0; }'; ta.dispatchEvent(new Event('input')); }""")
    pg.click('.wb .run.sub'); pg.wait_for_timeout(3000)
    print('judge:', pg.inner_text('.jres')[:160].replace('\n', ' | '))
    pg.screenshot(path='/tmp/s_judge.png', full_page=True)
    pg.goto(base + '#problems'); pg.wait_for_timeout(500); pg.screenshot(path='/tmp/s_probs.png')
    pg.goto(base + '#exams'); pg.wait_for_timeout(500); pg.screenshot(path='/tmp/s_exams.png')
    pg.goto(base + '#exam/hello/1'); pg.wait_for_timeout(500); pg.click('#exGo'); pg.wait_for_timeout(500)
    pg.check('input[name=q0][value="0"]'); pg.check('input[name=q1][value="1"]')
    pg.screenshot(path='/tmp/s_exam.png')
    pg.click('#exFin'); pg.click('#exFin'); pg.wait_for_timeout(1500)
    print('exam result:', pg.inner_text('.score')[:100].replace('\n', ' | '))
    pg.screenshot(path='/tmp/s_res.png', full_page=True)
    b.close()
print('\n'.join(errs) or 'no errors')
