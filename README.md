# সি শিখি · Learn C

This Project is dedicated to my Friend, My Sister, Ramisa. Maybe without her I wouldnt have got the idea!

A complete, bilingual (বাংলা + English) C programming course that runs in the browser: from installing gcc to pointers, structures, files and the preprocessor.

![Home](docs/screenshots/home-bn.png)

## What is inside

| | |
|---|---|
| **36 chapters in 10 parts** | Intro and compiling · variables, data types, `#define`/`const`/`enum`, I/O, operators, `++`/`--`, casts · if-else, switch, loops, break/continue/goto · functions, scope and global variables, recursion · arrays, 2D arrays, strings, string functions · pointers, pointer arithmetic, function pointers, malloc · struct, union/enum/typedef · files, the preprocessor and multi-file programs, argc/argv · bit operations, debugging, the standard library · a student-records project, cheat sheet and roadmap |
| **Each chapter** | Cody's simple story → detailed explanation → step-by-step memory animations → real gcc-compiled examples you can edit and run → common mistakes → "go deeper" → practice task → quiz |
| **198 judge problems** | 6 per topic (2 beginner, 2 medium, 2 hard), auto-judged on hidden tests |
| **108 timed exams** | Beginner (12 min), medium (18 min) and hard (25 min) for every topic: 5 MCQs + a coding problem with partial credit |
| **Mistake explanations** | About 60 gcc error patterns, runtime crashes (segfault, division by zero, timeouts) and wrong-answer analysis (prompts, decimals, overflow, off-by-one, `scanf`→`fgets` newline…) explained in Bangla and English |
| **C playground** | gcc 13 (`-std=gnu17 -Wall -Wextra`, `-lm`), stdin box, -O0/-O2, format, share link, Compiler Explorer |

![Judge](docs/screenshots/judge-en.png)

## Run it

It is a static site with no build step:

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

Opening `index.html` directly (`file://`) also works. Code runs on [Wandbox](https://wandbox.org) (fallback: [Compiler Explorer](https://godbolt.org)), so running code needs an internet connection; everything else works offline.

### GitHub Pages

Settings → Pages → Deploy from branch → `main` / root.

## Project layout

```
index.html        page shell, styles, C syntax highlighter, loader
app.js            chapters, routing, code blocks, quizzes
pg.js             compiler backends, editor, playground
judge.js          judge harness, verdicts, mistake explanations
exam.js           problems list, problem pages, exams
labs.js           interactive labs (printf, sizes, overflow, bits, …)
ch/scenes.js      step-by-step animations (one step = one line of code)
ch/c0.js … c9.js  chapter content (bilingual)
src/*.c           example programs (comments "বাংলা || English")
sol/*.c           model solutions + tests for every problem
ex/, ex_en/       built examples with real gcc output (generated)
gen/              judge data (generated; big tests in gen/big/, loaded on submit)
tools/            build.py, validate.js, jtest.js, smoke.py
docs/screenshots/
```

## Editing content

```bash
python3 tools/build.py      # compile & run every example and solution with gcc, regenerate ex/ and gen/
node tools/validate.js      # check chapters, quizzes, exams, problems and translations
node tools/jtest.js         # judge self-test with local gcc
python3 tools/smoke.py en   # browser smoke test (needs Playwright)
```

Example directives in `src/*.c`: `//@in` (stdin), `//@args`, `//@warn` (warnings expected), `//@norun`, `//@err`.
Solutions in `sol/*.c` carry `/*@tests … @*/` (tests separated by `---`, `-` = empty input) and optionally `/*@gen … @*/` (Python that appends to `tests`). Expected outputs always come from running the model solution, never typed by hand.

## Screenshots

| | |
|---|---|
| ![Chapter](docs/screenshots/chapter-bn.png) | ![Playground](docs/screenshots/playground-en.png) |
| ![Problems](docs/screenshots/problems-en.png) | ![Exams](docs/screenshots/exams-en.png) |
# Learn_C
