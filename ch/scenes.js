/* ধাপে ধাপে অ্যানিমেশন: প্রতিটি ধাপ কোডের ঠিক একটা লাইনের সাথে মেলে
   Step-by-step animations: every step matches exactly one line of code.
   B = box, T = text, A = arrow, O = output console, TR = trace builder (variables, array, condition, output). */
window.SC = {};
{
const ok = L('সত্য ✓', 'true ✓'), no = L('মিথ্যা ✗', 'false ✗');

/* ---------- home: variables, addresses and a pointer ---------- */
SC.hero = {
  t: L('সি এক নজরে: ভেরিয়েবল, ঠিকানা আর পয়েন্টার', 'C at a glance: variables, addresses and a pointer'),
  code: 'int main(void) {\n    int x = 10;\n    int *p = &x;\n    *p = 25;\n    printf("%d\\n", x);\n    return 0;\n}',
  frames: [
    F(0, L('প্রোগ্রাম শুরু হয় <b>main</b> থেকে। <b>▶ চালান</b> চাপুন, অথবা <b>▶|</b> দিয়ে এক ধাপ করে এগোন।', 'A program starts at <b>main</b>. Press <b>▶ Play</b>, or step with <b>▶|</b>.'),
      [B('mem', 20, 20, 560, 150, '', 'm', L('মেমরি (RAM)', 'memory (RAM)')), O('out', 20, 190, 560, 60, '')]),
    F(1, L('<b>int x = 10;</b> মেমরিতে ৪ বাইটের একটা বাক্স: নাম <b>x</b>, ভেতরে <b>10</b>, ঠিকানা ধরি <b>1000</b>।', '<b>int x = 10;</b> a 4-byte box in memory: named <b>x</b>, holding <b>10</b>, at address <b>1000</b> (say).'),
      [B('mem', 20, 20, 560, 150, '', 'm', L('মেমরি (RAM)', 'memory (RAM)')), B('x', 50, 60, 190, 74, '10', 'r', 'int x · @1000'), O('out', 20, 190, 560, 60, '')]),
    F(2, L('<b>int *p = &x;</b> p একটা <b>পয়েন্টার</b>: এর ভেতরে সংখ্যা নয়, একটা <b>ঠিকানা</b> (1000)। তীরটা দেখায় p কোথায় "তাকিয়ে" আছে।', '<b>int *p = &x;</b> p is a <b>pointer</b>: it holds not a number but an <b>address</b> (1000). The arrow shows where p "points".'),
      [B('mem', 20, 20, 560, 150, '', 'm', L('মেমরি (RAM)', 'memory (RAM)')), B('x', 50, 60, 190, 74, '10', 'r', 'int x · @1000'), B('p', 360, 60, 190, 74, '1000', 's', 'int *p · @2000'), A('ap', 360, 97, 244, 97, 's'), O('out', 20, 190, 560, 60, '')]),
    F(3, L('<b>*p = 25;</b> * মানে "তীর ধরে যাও"। p-এর ঠিকানায় (1000) গিয়ে 25 লেখা হলো, তাই <b>x নিজেই</b> 25 হয়ে গেল, যদিও x-এর নাম লেখা হয়নি!', '<b>*p = 25;</b> * means "follow the arrow". 25 is written at p\'s address (1000), so <b>x itself</b> becomes 25, without even naming x!'),
      [B('mem', 20, 20, 560, 150, '', 'm', L('মেমরি (RAM)', 'memory (RAM)')), B('x', 50, 60, 190, 74, '25', 'g', 'int x · @1000'), B('p', 360, 60, 190, 74, '1000', 's', 'int *p · @2000'), A('ap', 360, 97, 244, 97, 'g'), O('out', 20, 190, 560, 60, '')]),
    F(4, L('<b>printf</b> x-এর মান ছাপে: <b>25</b>। পয়েন্টার দিয়ে একটা ফাংশন অন্যের ভেরিয়েবল বদলাতে পারে: সি-র সবচেয়ে শক্তিশালী ধারণা।', '<b>printf</b> prints x: <b>25</b>. With pointers, a function can change someone else\'s variable: C\'s most powerful idea.'),
      [B('mem', 20, 20, 560, 150, '', 'm', L('মেমরি (RAM)', 'memory (RAM)')), B('x', 50, 60, 190, 74, '25', 'g', 'int x · @1000'), B('p', 360, 60, 190, 74, '1000', 's', 'int *p · @2000'), A('ap', 360, 97, 244, 97, 's'), O('out', 20, 190, 560, 60, '25')]),
    F(5, L('<b>return 0;</b> মানে "ঠিকঠাক শেষ"। main শেষ হলে এর লোকাল ভেরিয়েবল (x, p) মুছে যায়।', '<b>return 0;</b> means "finished fine". When main ends, its local variables (x, p) are wiped.'),
      [B('mem', 20, 20, 560, 150, '', 'm', L('মেমরি (RAM): খালি', 'memory (RAM): empty')), O('out', 20, 190, 560, 60, '25\n[exit code 0]')])
  ]
};

/* ---------- intro: source → gcc → machine code → output ---------- */
SC.intro = {
  t: L('সোর্স কোড থেকে চলমান প্রোগ্রাম', 'From source code to a running program'),
  code: 'main.c        (source)\n   ↓  gcc main.c -o main\nmain          (executable)\n   ↓  ./main\nHello, World!',
  frames: [
    F(0, L('আপনি লেখেন <b>main.c</b>: মানুষের পড়ার মতো লেখা। কম্পিউটার এটা সরাসরি চালাতে পারে না।', 'You write <b>main.c</b>: text a human can read. The computer cannot run it directly.'),
      [B('src', 20, 30, 170, 70, 'main.c', 'r', L('সোর্স কোড (লেখা)', 'source code (text)'))]),
    F(1, L('<b>gcc</b> কম্পাইলার পুরো ফাইলটা পড়ে মেশিনের ভাষায় অনুবাদ করে। ভুল থাকলে এখানেই থামে আর এরর দেখায়।', 'The <b>gcc</b> compiler reads the whole file and translates it into machine language. If there are mistakes it stops here with errors.'),
      [B('src', 20, 30, 170, 70, 'main.c', 'r', L('সোর্স কোড (লেখা)', 'source code (text)')), A('a1', 190, 65, 225, 65, 'r'), B('gcc', 228, 30, 140, 70, 'gcc', 'y', L('অনুবাদ করছে…', 'translating…'))]),
    F(2, L('তৈরি হলো <b>main</b>: একটা চালানোর যোগ্য ফাইল, ভেতরে শুধু 0 আর 1 (মেশিন কোড)।', 'Out comes <b>main</b>: an executable file, only 0s and 1s inside (machine code).'),
      [B('src', 20, 30, 170, 70, 'main.c', 'r', L('সোর্স কোড (লেখা)', 'source code (text)')), A('a1', 190, 65, 225, 65, 'r'), B('gcc', 228, 30, 140, 70, 'gcc', 'm', L('কম্পাইলার', 'compiler')), A('a2', 368, 65, 405, 65, 'r'), B('exe', 408, 30, 172, 70, '0101 1100…', 's', L('main (মেশিন কোড)', 'main (machine code)'))]),
    F(3, L('<b>./main</b> চালালে CPU সরাসরি মেশিন কোড চালায়…', 'Running <b>./main</b> makes the CPU execute the machine code directly…'),
      [B('src', 20, 30, 170, 70, 'main.c', 'r', L('সোর্স কোড (লেখা)', 'source code (text)')), A('a1', 190, 65, 225, 65, 'r'), B('gcc', 228, 30, 140, 70, 'gcc', 'm', L('কম্পাইলার', 'compiler')), A('a2', 368, 65, 405, 65, 'r'), B('exe', 408, 30, 172, 70, '0101 1100…', 'y', L('চলছে…', 'running…')), A('a3', 494, 100, 494, 140, 's'), O('out', 20, 142, 560, 60, '$ ./main')]),
    F(4, L('…আর স্ক্রিনে আসে <b>Hello, World!</b> একবার কম্পাইল করলে প্রোগ্রামটা যতবার খুশি চালানো যায়।', '…and <b>Hello, World!</b> appears. Compile once, then run the program as often as you like.'),
      [B('src', 20, 30, 170, 70, 'main.c', 'r', L('সোর্স কোড (লেখা)', 'source code (text)')), A('a1', 190, 65, 225, 65, 'r'), B('gcc', 228, 30, 140, 70, 'gcc', 'm', L('কম্পাইলার', 'compiler')), A('a2', 368, 65, 405, 65, 'r'), B('exe', 408, 30, 172, 70, '0101 1100…', 's', L('main (মেশিন কোড)', 'main (machine code)')), A('a3', 494, 100, 494, 140, 's'), O('out', 20, 142, 560, 60, '$ ./main\nHello, World!')])
  ]
};

/* ---------- hello: how the program runs ---------- */
const hx = [B('os', 20, 30, 130, 64, 'OS', 'm', L('অপারেটিং সিস্টেম', 'operating system'))];
SC.hello = {
  t: L('প্রোগ্রামটা কীভাবে চলে', 'How the program runs'),
  code: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, World!\\n");\n    printf("I am learning C.\\n");\n    return 0;\n}',
  frames: [
    F(0, L('কম্পাইলের আগেই প্রিপ্রসেসর <b>stdio.h</b>-এর লেখা এখানে বসিয়ে দেয়, যাতে কম্পাইলার <b>printf</b> চেনে।', 'Before compiling, the preprocessor pastes the contents of <b>stdio.h</b> here so the compiler knows <b>printf</b>.'),
      [B('h', 20, 30, 200, 64, 'stdio.h', 's', L('printf, scanf, … এর ঘোষণা', 'declares printf, scanf, …')), A('ha', 220, 62, 268, 62, 's'), B('mc', 270, 30, 180, 64, 'main.c', 'r', L('এখন printf চেনে', 'now knows printf')), O('out', 20, 130, 560, 80, '')]),
    F(2, L('প্রোগ্রাম চালালে অপারেটিং সিস্টেম <b>main</b> ফাংশনকে ডাকে। কাজ শুরু হয় main-এর প্রথম লাইন থেকে।', 'When you run the program, the operating system calls <b>main</b>. Work starts at main\'s first line.'),
      [...hx, A('a', 150, 62, 218, 62, 'r'), B('m', 220, 30, 170, 64, 'main()', 'y', L('চলছে', 'running')), O('out', 20, 130, 560, 80, '')]),
    F(3, L('প্রথম printf: <b>Hello, World!</b> ছাপা হলো, তারপর <code>\\n</code> কার্সরকে পরের লাইনে নামিয়ে দিল।', 'The first printf prints <b>Hello, World!</b>, then <code>\\n</code> moves the cursor to the next line.'),
      [...hx, A('a', 150, 62, 218, 62, 'r'), B('m', 220, 30, 170, 64, 'main()', 'y', L('চলছে', 'running')), O('out', 20, 130, 560, 80, 'Hello, World!\n')]),
    F(4, L('দ্বিতীয় printf নতুন লাইনে লেখে। \\n না দিলে দুটো বাক্য একই লাইনে জোড়া লেগে যেত।', 'The second printf writes on the new line. Without \\n the two sentences would be glued onto one line.'),
      [...hx, A('a', 150, 62, 218, 62, 'r'), B('m', 220, 30, 170, 64, 'main()', 'y', L('চলছে', 'running')), O('out', 20, 130, 560, 80, 'Hello, World!\nI am learning C.')]),
    F(5, L('<b>return 0;</b> main শেষ, আর অপারেটিং সিস্টেম পায় <b>0</b> মানে "সফল"।', '<b>return 0;</b> main ends and the operating system receives <b>0</b>, meaning "success".'),
      [...hx, A('a', 218, 62, 150, 62, 'g'), B('m', 220, 30, 170, 64, 'return 0', 'g', L('শেষ', 'finished')), B('ex', 420, 30, 160, 64, '0', 'g', 'exit code'), O('out', 20, 130, 560, 80, 'Hello, World!\nI am learning C.')])
  ]
};

/* ---------- compile: four stages ---------- */
const cs = [
  B('c', 20, 30, 120, 64, 'main.c', 'r', L('তোমার কোড', 'your code')),
  B('i', 170, 30, 120, 64, 'main.i', 'r', L('প্রিপ্রসেসর', 'preprocessor')),
  B('s', 320, 30, 120, 64, 'main.s', 'r', L('কম্পাইলার', 'compiler')),
  B('o', 470, 30, 110, 64, 'main.o', 'r', L('অ্যাসেম্বলার', 'assembler'))];
const ca = [A('a1', 140, 62, 168, 62, 'r'), A('a2', 290, 62, 318, 62, 'r'), A('a3', 440, 62, 468, 62, 'r')];
const hot = (b, sub) => Object.assign({}, b, { c: 'y', sub });
SC.compile = {
  t: L('gcc main.c -o main: ভেতরে কী হয়', 'gcc main.c -o main: what happens inside'),
  code: '1. preprocess   main.c → main.i\n2. compile      main.i → main.s\n3. assemble     main.s → main.o\n4. link         main.o + libc → main',
  frames: [
    F(0, L('<b>প্রিপ্রসেসর:</b> #include ফাইল বসায়, #define বদলায়, কমেন্ট মোছে। ফল: বিশাল একটা .i ফাইল (এখনো সি)।', '<b>Preprocessor:</b> pastes #include files, replaces #define, removes comments. Result: a huge .i file (still C).'),
      [cs[0], ca[0], hot(cs[1], L('#include বসানো', '#includes pasted'))]),
    F(1, L('<b>কম্পাইলার:</b> সি-কে অ্যাসেম্বলি ভাষায় অনুবাদ করে। সিনট্যাক্স আর টাইপের এরর এই ধাপেই ধরা পড়ে।', '<b>Compiler:</b> translates C into assembly language. Syntax and type errors are caught at this stage.'),
      [cs[0], ca[0], cs[1], ca[1], hot(cs[2], L('mov, add, call…', 'mov, add, call…'))]),
    F(2, L('<b>অ্যাসেম্বলার:</b> অ্যাসেম্বলি থেকে মেশিন কোড: অবজেক্ট ফাইল .o। কিন্তু printf-এর আসল কোড এখনো নেই!', '<b>Assembler:</b> assembly becomes machine code: an object file .o. But printf\'s real code is still missing!'),
      [cs[0], ca[0], cs[1], ca[1], cs[2], ca[2], hot(cs[3], L('0 আর 1', '0s and 1s'))]),
    F(3, L('<b>লিংকার:</b> main.o আর সি লাইব্রেরির (libc) printf জুড়ে চূড়ান্ত প্রোগ্রাম <b>main</b>। "undefined reference" এরর আসে এই ধাপ থেকে।', '<b>Linker:</b> joins main.o with printf from the C library (libc) into the final program <b>main</b>. "undefined reference" errors come from this stage.'),
      [cs[0], ca[0], cs[1], ca[1], cs[2], ca[2], cs[3], B('lib', 250, 150, 160, 64, 'libc', 's', L('printf-এর আসল কোড', 'printf\'s real code')), A('a4', 525, 94, 525, 148, 'g'), A('a5', 410, 182, 458, 182, 's'), B('x', 460, 150, 120, 64, 'main', 'g', L('চূড়ান্ত প্রোগ্রাম', 'final program'))])
  ]
};

/* ---------- vars ---------- */
SC.vars = TR({
  t: L('মেমরিতে ভেরিয়েবল', 'Variables in memory'),
  code: 'int age = 20;\ndouble price = 99.5;\nchar grade = \'A\';\nage = 21;\nage = age + 1;\nprintf("%d\\n", age);',
  sub: { age: 'int age · 4 B', price: 'double price · 8 B', grade: 'char grade · 1 B' }, vw: 160,
  steps: [
    { l: 0, c: L('<b>int age = 20;</b> মেমরিতে ৪ বাইটের একটা বাক্স, নাম <b>age</b>, ভেতরে 20।', '<b>int age = 20;</b> a 4-byte box in memory, named <b>age</b>, holding 20.'), v: { age: 20 }, o: '' },
    { l: 1, c: L('<b>double</b>: ৮ বাইটের বাক্স, দশমিক রাখতে পারে।', '<b>double</b>: an 8-byte box that can hold decimals.'), v: { price: 99.5 } },
    { l: 2, c: L('<b>char</b>: ১ বাইট, একটা অক্ষর। ভেতরে আসলে সংখ্যা 65 (\'A\'-এর ASCII কোড)।', '<b>char</b>: 1 byte, one character. Inside it is really the number 65 (the ASCII code of \'A\').'), v: { grade: "'A'" } },
    { l: 3, c: L('<b>age = 21;</b> পুরনো 20 মুছে 21। <b>=</b> মানে "ডান দিকের মান বাঁ দিকের বাক্সে রাখো", গণিতের "সমান" নয়। (হলুদ ঝলক = মান বদলেছে)', '<b>age = 21;</b> the old 20 is wiped and 21 stored. <b>=</b> means "store the right side in the box on the left", not maths "equals". (Yellow flash = value changed)'), v: { age: 21 } },
    { l: 4, c: L('<b>age = age + 1;</b> আগে ডান দিক হিসাব: age + 1 = 21 + 1 = <b>22</b>…', '<b>age = age + 1;</b> first the right side is computed: age + 1 = 21 + 1 = <b>22</b>…'), q: ['21 + 1 = 22', null, L('ডান দিক আগে', 'right side first')] },
    { l: 4, c: L('…তারপর 22 বাঁ দিকের বাক্সে। গণিতে x = x + 1 অসম্ভব, প্রোগ্রামে প্রতিদিনের কাজ!', '…then 22 goes into the box on the left. In maths x = x + 1 is impossible; in programs it is everyday!'), v: { age: 22 } },
    { l: 5, c: L('printf বাক্সের এখনকার মান ছাপে: <b>22</b>।', 'printf prints the box\'s current value: <b>22</b>.'), o: '22' }
  ]
});

/* ---------- consts: macro pasting ---------- */
SC.consts = {
  t: L('প্রিপ্রসেসর কীভাবে বসিয়ে দেয়', 'How the preprocessor pastes'),
  code: '#define BAD(x)  x * x\n#define GOOD(x) ((x) * (x))\n\nBAD(2 + 3)\nGOOD(2 + 3)',
  frames: [
    F(0, L('#define শুধু <b>লেখা</b> মনে রাখে: "BAD(x) দেখলে x * x লিখে দাও"। কোনো হিসাব হয় না।', '#define only remembers <b>text</b>: "where you see BAD(x), write x * x". No maths happens.'),
      [B('m1', 20, 30, 230, 64, 'BAD(x) → x * x', 'm', L('শুধু লেখা বদল', 'text replacement only'))]),
    F(3, L('<b>BAD(2 + 3)</b>: x-এর জায়গায় হুবহু "2 + 3" বসে: <b>2 + 3 * 2 + 3</b>।', '<b>BAD(2 + 3)</b>: "2 + 3" is pasted exactly where x was: <b>2 + 3 * 2 + 3</b>.'),
      [B('m1', 20, 30, 230, 64, 'BAD(x) → x * x', 'm', L('শুধু লেখা বদল', 'text replacement only')), B('b1', 20, 130, 160, 64, 'BAD(2 + 3)', 'r', L('তুমি লিখলে', 'you wrote')), A('ba', 180, 162, 218, 162, 'r'), B('b2', 220, 130, 200, 64, '2 + 3 * 2 + 3', 'y', L('বসানোর পরে', 'after pasting'))]),
    F(3, L('গুণ আগে হয়: 2 + <b>6</b> + 3 = <b>11</b>, 25 নয়!', 'Multiplication goes first: 2 + <b>6</b> + 3 = <b>11</b>, not 25!'),
      [B('m1', 20, 30, 230, 64, 'BAD(x) → x * x', 'm', L('শুধু লেখা বদল', 'text replacement only')), B('b1', 20, 130, 160, 64, 'BAD(2 + 3)', 'r', L('তুমি লিখলে', 'you wrote')), A('ba', 180, 162, 218, 162, 'r'), B('b2', 220, 130, 200, 64, '2 + 3 * 2 + 3', 'm', L('বসানোর পরে', 'after pasting')), A('bb', 420, 162, 448, 162, 'x'), B('b3', 450, 130, 130, 64, '11', 'x', L('ভুল!', 'wrong!'))]),
    F(4, L('<b>GOOD(2 + 3)</b>: বন্ধনী থাকায় ((2 + 3) * (2 + 3)) = 5 × 5 = <b>25</b> ✓ ম্যাক্রোতে সবসময় বন্ধনী!', '<b>GOOD(2 + 3)</b>: thanks to the parentheses, ((2 + 3) * (2 + 3)) = 5 × 5 = <b>25</b> ✓ Always parenthesise macros!'),
      [B('m1', 20, 30, 230, 64, 'BAD(x) → x * x', 'm', L('শুধু লেখা বদল', 'text replacement only')), B('m2', 290, 30, 290, 64, 'GOOD(x) → ((x) * (x))', 's', L('বন্ধনীসহ', 'with parentheses')), B('b1', 20, 130, 160, 64, 'GOOD(2 + 3)', 'r', L('তুমি লিখলে', 'you wrote')), A('ba', 180, 162, 218, 162, 'r'), B('b2', 220, 130, 200, 64, '((2+3) * (2+3))', 'm', L('বসানোর পরে', 'after pasting')), A('bb', 420, 162, 448, 162, 'g'), B('b3', 450, 130, 130, 64, '25', 'g', L('ঠিক ✓', 'right ✓'))])
  ]
};

/* ---------- io: scanf needs the address ---------- */
const nB = (t, c) => B('n', 20, 40, 170, 70, t, c, 'int n · @1000');
SC.io = {
  t: L('scanf("%d", &n): ঠিকানায় মান রাখা', 'scanf("%d", &n): storing through an address'),
  code: 'int n;\nscanf("%d", &n);\nprintf("%d\\n", n * 2);',
  frames: [
    F(0, L('<b>int n;</b> n-এর বাক্স তৈরি, ঠিকানা ধরি 1000। ভেতরে এখনো <b>আবর্জনা</b> (যা খুশি): মান দেওয়া হয়নি।', '<b>int n;</b> n\'s box is created, say at address 1000. It still holds <b>garbage</b> (anything): no value was given.'),
      [nB('?', 'm'), O('out', 20, 160, 560, 60, '')]),
    F(1, L('<b>&n</b> মানে "n-এর ঠিকানা" = 1000। scanf মান নয়, <b>ঠিকানাটা</b> পায়: কোথায় লিখতে হবে।', '<b>&n</b> means "the address of n" = 1000. scanf gets not the value but the <b>address</b>: where to write.'),
      [nB('?', 'm'), B('amp', 230, 40, 140, 70, '1000', 's', '&n'), A('aa', 370, 75, 408, 75, 's'), B('sc', 410, 40, 170, 70, 'scanf', 'y', L('ঠিকানা পেল', 'got the address')), O('out', 20, 160, 560, 60, '')]),
    F(1, L('কিবোর্ডে 21 লিখে Enter। scanf সেটা পড়ে ঠিকানা 1000-এ লেখে, তাই <b>n = 21</b>।', 'You type 21 and Enter. scanf reads it and writes it at address 1000, so <b>n = 21</b>.'),
      [nB('21', 'g'), B('amp', 230, 40, 140, 70, '1000', 's', '&n'), A('aa', 370, 75, 408, 75, 's'), B('sc', 410, 40, 170, 70, 'scanf', 'y', L('1000-এ লিখছে', 'writing at 1000')), A('w', 495, 40, 105, 40, 'g', .2), O('out', 20, 160, 560, 60, '21⏎')]),
    F(2, L('n = 21, তাই <b>42</b> ছাপা হলো। & ভুলে গেলে scanf n-এর আবর্জনা মানকে "ঠিকানা" ভেবে সেখানে লিখত: সাধারণত <b>Segmentation fault</b>।', 'n = 21, so <b>42</b> is printed. Forget the & and scanf would treat n\'s garbage as an "address" and write there: usually a <b>Segmentation fault</b>.'),
      [nB('21', 'r'), O('out', 20, 160, 560, 60, '21⏎\n42')])
  ]
};

/* ---------- incdec ---------- */
SC.incdec = TR({
  t: L('y = x++ বনাম z = ++x', 'y = x++ versus z = ++x'),
  code: 'int x = 5;\nint y = x++;\n// x = 6, y = 5\nint z = ++x;\n// x = 7, z = 7',
  steps: [
    { l: 0, c: L('শুরুতে x = 5।', 'At the start x = 5.'), v: { x: 5 } },
    { l: 1, c: L('<b>x++</b> (পোস্টফিক্স): আগে <b>পুরনো মান</b> ব্যবহার হয়: y পায় 5…', '<b>x++</b> (postfix): the <b>old value</b> is used first: y gets 5…'), v: { y: 5 }, q: ['y = x++', null, L('আগে ব্যবহার', 'use first')] },
    { l: 1, c: L('…তারপর x এক বাড়ে: x = 6। y থাকে 5।', '…then x grows by one: x = 6. y stays 5.'), v: { x: 6 }, q: ['x = x + 1', null, L('পরে বাড়াও', 'then add 1')] },
    { l: 3, c: L('<b>++x</b> (প্রিফিক্স): আগে x বাড়ে: x = 7…', '<b>++x</b> (prefix): x grows first: x = 7…'), v: { x: 7 }, q: ['x = x + 1', null, L('আগে বাড়াও', 'add 1 first')] },
    { l: 3, c: L('…তারপর <b>নতুন মান</b> 7 যায় z-এ। মনে রাখার উপায়: ++ যেদিকে, কাজ সেই ক্রমে।', '…then the <b>new value</b> 7 goes into z. Memory trick: the ++ comes first or last, and so does the adding.'), v: { z: 7 }, q: ['z = x', null, L('তারপর ব্যবহার', 'then use')] }
  ]
});

/* ---------- ifelse ---------- */
SC.ifelse = TR({
  t: L('if-else কীভাবে চলে', 'How if-else runs'),
  code: 'int n = 7;\nif (n % 2 == 0) {\n    printf("Even\\n");\n} else {\n    printf("Odd\\n");\n}',
  steps: [
    { l: 0, c: L('n = 7।', 'n = 7.'), v: { n: 7 }, o: '' },
    { l: 1, c: L('শর্তের প্রথম অংশ: <b>7 % 2</b> = ভাগশেষ <b>1</b>।', 'First part of the condition: <b>7 % 2</b> = remainder <b>1</b>.'), q: ['7 % 2 → 1', null, L('ভাগশেষ', 'remainder')] },
    { l: 1, c: L('তারপর <b>1 == 0</b>? না, মিথ্যা। তাই if-এর ব্লক (Even) <b>পুরোটা বাদ</b>।', 'Then <b>1 == 0</b>? No, false. So the if block (Even) is <b>skipped entirely</b>.'), q: ['1 == 0', false] },
    { l: 4, c: L('মিথ্যা হলে চলে <b>else</b> ব্লক: <b>Odd</b>। if আর else-এর মধ্যে ঠিক একটাই চলে, কখনো দুটো নয়।', 'When false, the <b>else</b> block runs: <b>Odd</b>. Exactly one of if and else runs, never both.'), o: 'Odd' }
  ]
});

/* ---------- switch (fall-through) ---------- */
SC.switch = TR({
  t: L('switch আর break: পড়ে যাওয়া (fall-through)', 'switch and break: falling through'),
  code: 'int day = 2;\nswitch (day) {\n    case 1: printf("Mon\\n");\n    case 2: printf("Tue\\n");\n    case 3: printf("Wed\\n"); break;\n    default: printf("?\\n");\n}',
  steps: [
    { l: 0, c: L('day = 2।', 'day = 2.'), v: { day: 2 }, o: '' },
    { l: 1, c: L('switch day-এর মান দেখে সরাসরি মিলে যাওয়া <b>case 2</b>-এ লাফ দেয় (case 1 দেখাই হয় না)।', 'switch looks at day and jumps straight to the matching <b>case 2</b> (case 1 is never even looked at).'), q: ['day == 2', null, L('কোথায় লাফ?', 'jump where?')] },
    { l: 3, c: L('case 2: <b>Tue</b> ছাপা হলো।', 'case 2: <b>Tue</b> is printed.'), o: 'Tue' },
    { l: 4, c: L('case 2-এর পরে <b>break নেই</b>, তাই কাজ নিচে <b>পড়ে যায়</b>: case 3-ও চলে, <b>Wed</b>! এটাই fall-through।', 'There is <b>no break</b> after case 2, so execution <b>falls through</b>: case 3 runs too, <b>Wed</b>! That is fall-through.'), o: 'Tue\nWed', q: ['case 3', null, L('পড়ে গেল!', 'fell through!')] },
    { l: 4, c: L('<b>break</b> পেয়ে switch থেকে বেরিয়ে যায়; default চলে না। প্রায় প্রতিটি case-এর শেষে break দিন।', '<b>break</b> leaves the switch; default does not run. End almost every case with break.'), q: ['break', null, L('বাইরে', 'leave')] },
    { l: 6, c: L('ফল: Tue আর Wed। "শুধু Tue" চাইলে case 2-এর শেষে break লাগত।', 'Result: Tue and Wed. For "only Tue", case 2 needed a break.') }
  ]
});

/* ---------- loops ---------- */
SC.loops = TR({
  t: L('for লুপ ধাপে ধাপে', 'A for loop step by step'), speed: 2700,
  code: 'int sum = 0;\nfor (int i = 1; i <= 3; i++) {\n    sum += i;\n}\nprintf("%d\\n", sum);',
  steps: [
    { l: 0, c: L('যোগফল জমানোর বাক্স: <b>sum = 0</b>।', 'A box to collect the total: <b>sum = 0</b>.'), v: { sum: 0 }, o: '' },
    { l: 1, c: L('<b>শুরু</b> (int i = 1): মাত্র একবার চলে।', '<b>Start</b> (int i = 1): runs only once.'), v: { i: 1 }, q: ['int i = 1', null, L('একবারই', 'once only')] },
    { l: 1, c: L('<b>শর্ত</b> যাচাই: 1 &lt;= 3 সত্য, তাই বডি চলবে।', 'Check the <b>condition</b>: 1 &lt;= 3 is true, so the body runs.'), q: ['1 <= 3', true] },
    { l: 2, c: L('<b>বডি:</b> sum = 0 + 1 = 1।', '<b>Body:</b> sum = 0 + 1 = 1.'), v: { sum: 1 } },
    { l: 1, c: L('<b>আপডেট</b> i++: i = 2। তারপর আবার শর্তে।', '<b>Update</b> i++: i = 2. Then back to the condition.'), v: { i: 2 }, q: ['i++', null, L('আপডেট', 'update')] },
    { l: 1, c: L('2 &lt;= 3 সত্য।', '2 &lt;= 3 is true.'), q: ['2 <= 3', true] },
    { l: 2, c: L('বডি: sum = 1 + 2 = 3।', 'Body: sum = 1 + 2 = 3.'), v: { sum: 3 } },
    { l: 1, c: L('i++: i = 3।', 'i++: i = 3.'), v: { i: 3 }, q: ['i++', null, L('আপডেট', 'update')] },
    { l: 1, c: L('3 &lt;= 3 সত্য (সমানও চলবে)।', '3 &lt;= 3 is true (equal counts).'), q: ['3 <= 3', true] },
    { l: 2, c: L('বডি: sum = 3 + 3 = 6।', 'Body: sum = 3 + 3 = 6.'), v: { sum: 6 } },
    { l: 1, c: L('i++: i = 4।', 'i++: i = 4.'), v: { i: 4 }, q: ['i++', null, L('আপডেট', 'update')] },
    { l: 1, c: L('4 &lt;= 3 <b>মিথ্যা</b>: লুপ শেষ। i শুধু লুপের ভেতরে ছিল, এখন মুছে যায়।', '4 &lt;= 3 is <b>false</b>: the loop ends. i only lived inside the loop and is now gone.'), q: ['4 <= 3', false] },
    { l: 4, c: L('ছাপা হলো <b>6</b>। বডি ঠিক ৩ বার চলেছে; শর্ত যাচাই হয়েছে ৪ বার।', 'Prints <b>6</b>. The body ran exactly 3 times; the condition was checked 4 times.'), v: { i: null }, o: '6' }
  ]
});

/* ---------- jump: continue and break ---------- */
SC.jump = TR({
  t: L('break বনাম continue', 'break versus continue'),
  code: 'for (int i = 1; i <= 6; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    printf("%d ", i);\n}\n// after the loop',
  steps: [
    { l: 3, c: L('i = 1: কোনো শর্ত সত্য নয়, তাই ছাপা হয় 1।', 'i = 1: no condition is true, so 1 is printed.'), v: { i: 1 }, o: '1' },
    { l: 3, c: L('i = 2: একইভাবে 2।', 'i = 2: likewise, 2.'), v: { i: 2 }, o: '1 2' },
    { l: 1, c: L('i = 3: <b>continue</b>! এই ঘুরের বাকিটা (printf) বাদ, সোজা i++-এ।', 'i = 3: <b>continue</b>! The rest of this round (printf) is skipped, straight to i++.'), v: { i: 3 }, q: ['i == 3', true, 'continue'] },
    { l: 3, c: L('i = 4: ছাপা হয় 4। লক্ষ করুন 3 নেই।', 'i = 4: 4 is printed. Notice 3 is missing.'), v: { i: 4 }, o: '1 2 4' },
    { l: 2, c: L('i = 5: <b>break</b>! পুরো লুপই শেষ, 6 কখনো আসে না।', 'i = 5: <b>break</b>! The whole loop ends; 6 never comes.'), v: { i: 5 }, q: ['i == 5', true, 'break'] },
    { l: 5, c: L('লুপের পরে। চূড়ান্ত আউটপুট: <b>1 2 4</b>। continue = "এই ঘুর বাদ", break = "লুপ শেষ"।', 'After the loop. Final output: <b>1 2 4</b>. continue = "skip this round", break = "end the loop".'), v: { i: null } }
  ]
});

/* ---------- funcs: a call and its frame ---------- */
const mainF = B('mf', 20, 20, 270, 150, '', 'm', L('main()-এর ফ্রেম', 'main() frame'));
SC.funcs = {
  t: L('ফাংশন ডাকলে কী হয়', 'What happens on a call'),
  code: 'int square(int x) {\n    return x * x;\n}\nint main(void) {\n    int a = 4;\n    int b = square(a + 1);\n    printf("%d\\n", b);\n}',
  frames: [
    F(4, L('main-এর নিজস্ব জায়গা (<b>ফ্রেম</b>): a = 4।', 'main has its own space (a <b>frame</b>): a = 4.'),
      [mainF, B('a', 40, 70, 100, 64, '4', 'r', 'a'), O('out', 20, 190, 560, 56, '')]),
    F(5, L('square(a + 1): আগে আর্গুমেন্ট হিসাব হয়: a + 1 = <b>5</b>।', 'square(a + 1): the argument is computed first: a + 1 = <b>5</b>.'),
      [mainF, B('a', 40, 70, 100, 64, '4', 'r', 'a'), B('arg', 330, 70, 120, 64, '5', 'y', 'a + 1'), O('out', 20, 190, 560, 56, '')]),
    F(0, L('square-এর জন্য <b>নতুন ফ্রেম</b>; x পায় 5-এর একটা <b>কপি</b>। x বদলালেও main-এর a বদলাবে না।', 'A <b>new frame</b> for square; x gets a <b>copy</b> of 5. Changing x would never change main\'s a.'),
      [mainF, B('a', 40, 70, 100, 64, '4', 'r', 'a'), B('sf', 310, 20, 270, 150, '', 's', L('square()-এর ফ্রেম', 'square() frame')), B('x', 330, 70, 120, 64, '5', 's', L('x (কপি)', 'x (copy)')), A('ca', 290, 95, 310, 95, 's'), O('out', 20, 190, 560, 56, '')]),
    F(1, L('<b>return x * x;</b> 5 × 5 = 25 হিসাব হলো।', '<b>return x * x;</b> 5 × 5 = 25 is computed.'),
      [mainF, B('a', 40, 70, 100, 64, '4', 'r', 'a'), B('sf', 310, 20, 270, 150, '', 's', L('square()-এর ফ্রেম', 'square() frame')), B('x', 330, 70, 120, 64, '5', 's', L('x (কপি)', 'x (copy)')), B('rv', 465, 70, 100, 64, '25', 'y', 'x * x'), O('out', 20, 190, 560, 56, '')]),
    F(5, L('25 ফেরত যায় যেখান থেকে ডাকা হয়েছিল, আর square-এর ফ্রেম (x সহ) <b>মুছে যায়</b>। b = 25।', '25 returns to where the call was made, and square\'s frame (with x) is <b>wiped</b>. b = 25.'),
      [mainF, B('a', 40, 70, 100, 64, '4', 'r', 'a'), B('b', 160, 70, 110, 64, '25', 'g', 'b'), A('ra', 460, 102, 272, 102, 'g', .25), O('out', 20, 190, 560, 56, '')]),
    F(6, L('printf ছাপে <b>25</b>।', 'printf prints <b>25</b>.'),
      [mainF, B('a', 40, 70, 100, 64, '4', 'r', 'a'), B('b', 160, 70, 110, 64, '25', 'r', 'b'), O('out', 20, 190, 560, 56, '25')])
  ]
};

/* ---------- scope: global, local, static ---------- */
SC.scope = TR({
  t: L('গ্লোবাল, লোকাল আর static কতক্ষণ বাঁচে', 'How long global, local and static live'),
  code: 'int count = 0;              // global\nvoid tick(void) {\n    int local = 0;\n    static int calls = 0;\n    local++; calls++; count++;\n    printf("%d %d %d\\n", local, calls, count);\n}\n// main: tick(); tick();',
  sub: { count: L('count (গ্লোবাল)', 'count (global)'), calls: L('calls (static)', 'calls (static)'), local: L('local (লোকাল)', 'local') }, vw: 160,
  steps: [
    { l: 0, c: L('<b>গ্লোবাল</b> count: প্রোগ্রাম শুরু থেকে শেষ পর্যন্ত থাকে, সব ফাংশন দেখতে পায়।', 'The <b>global</b> count lives from start to end of the program, and every function can see it.'), v: { count: 0 }, o: '' },
    { l: 3, c: L('<b>static</b> calls-ও প্রোগ্রামের শুরুতে <b>একবারই</b> তৈরি হয়; "= 0" আর কখনো চলে না।', 'The <b>static</b> calls is also created <b>once</b>, at program start; its "= 0" never runs again.'), v: { calls: 0 } },
    { l: 2, c: L('main প্রথমবার tick() ডাকল: <b>লোকাল</b> local তৈরি হলো, = 0।', 'main calls tick() the first time: the <b>local</b> variable local is created, = 0.'), v: { local: 0 } },
    { l: 4, c: L('তিনটাই এক বাড়ল।', 'All three grow by one.'), v: { local: 1, calls: 1, count: 1 } },
    { l: 5, c: L('ছাপা হলো 1 1 1।', 'It prints 1 1 1.'), o: '1 1 1' },
    { l: 6, c: L('tick শেষ: local <b>মুছে গেল</b>। calls আর count থেকে গেল।', 'tick ends: local is <b>destroyed</b>. calls and count remain.'), v: { local: null } },
    { l: 2, c: L('দ্বিতীয় ডাক: <b>নতুন</b> local, আবার 0 থেকে।', 'Second call: a <b>brand-new</b> local, starting at 0 again.'), v: { local: 0 } },
    { l: 4, c: L('local = 1, কিন্তু calls = 2 আর count = 2: ওরা আগের মান মনে রেখেছে।', 'local = 1, but calls = 2 and count = 2: they remembered their old values.'), v: { local: 1, calls: 2, count: 2 } },
    { l: 5, c: L('ছাপা হলো <b>1 2 2</b>। static = লোকালের মতো লুকানো, গ্লোবালের মতো দীর্ঘজীবী।', 'It prints <b>1 2 2</b>. static = hidden like a local, long-lived like a global.'), o: '1 1 1\n1 2 2' },
    { l: 6, c: L('local আবার মুছে গেল।', 'local is destroyed again.'), v: { local: null } }
  ]
});

/* ---------- recursion: the call stack ---------- */
const fb = (k, y, t, c, sub) => B(k, 20, y, 300, 52, t, c, sub);
const mainR = fb('mn', 214, 'main', 'm', L('printf(fact(3)) অপেক্ষায়', 'waiting in printf(fact(3))'));
const stackT = null;
SC.recursion = {
  t: L('fact(3): স্ট্যাকে নামা আর ফিরে আসা', 'fact(3): down the stack and back up'), speed: 3000,
  code: 'long long fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}\n// main: printf("%lld\\n", fact(3));',
  frames: [
    F(4, L('main fact(3) ডাকল। প্রতিটি ডাক স্ট্যাকের ওপরে একটা নতুন <b>ফ্রেম</b> (নিজস্ব n সহ) বসায়; স্ট্যাক ওপরে বাড়ে ↑।', 'main calls fact(3). Every call puts a new <b>frame</b> (with its own n) on top of the stack, which grows upward ↑.'),
      [mainR, fb('f3', 154, 'fact(n = 3)', 'r', L('নতুন ফ্রেম', 'new frame')), O('out', 350, 214, 230, 52, '')]),
    F(1, L('n = 3: 3 &lt;= 1? না, তাই বেস কেস নয়।', 'n = 3: 3 &lt;= 1? No, so not the base case.'),
      [mainR, fb('f3', 154, 'fact(n = 3)', 'r', ''), B('q', 350, 154, 200, 52, '3 <= 1', 'x', no), O('out', 350, 214, 230, 52, '')]),
    F(2, L('3 × fact(2) লাগবে: fact(3) <b>অপেক্ষা</b> করে, আর fact(2) ডাকে।', 'It needs 3 × fact(2): fact(3) <b>waits</b> and calls fact(2).'),
      [mainR, fb('f3', 154, '3 × fact(2)', 'y', L('অপেক্ষায়…', 'waiting…')), fb('f2', 94, 'fact(n = 2)', 'r', L('নতুন ফ্রেম', 'new frame')), O('out', 350, 214, 230, 52, '')]),
    F(2, L('একইভাবে fact(2) অপেক্ষা করে "2 × ?" নিয়ে, আর fact(1) ডাকে।', 'Likewise fact(2) waits with "2 × ?" and calls fact(1).'),
      [mainR, fb('f3', 154, '3 × fact(2)', 'y', L('অপেক্ষায়…', 'waiting…')), fb('f2', 94, '2 × fact(1)', 'y', L('অপেক্ষায়…', 'waiting…')), fb('f1', 34, 'fact(n = 1)', 'r', L('নতুন ফ্রেম', 'new frame')), O('out', 350, 214, 230, 52, '')]),
    F(1, L('<b>বেস কেস!</b> 1 &lt;= 1 সত্য: fact(1) আর কাউকে না ডেকে সরাসরি 1 ফেরত দেয়। বেস কেস না থাকলে স্ট্যাক ভরে ক্র্যাশ হতো।', '<b>Base case!</b> 1 &lt;= 1 is true: fact(1) returns 1 without calling anyone. Without a base case the stack would overflow and crash.'),
      [mainR, fb('f3', 154, '3 × fact(2)', 'y', L('অপেক্ষায়…', 'waiting…')), fb('f2', 94, '2 × fact(1)', 'y', L('অপেক্ষায়…', 'waiting…')), fb('f1', 34, 'return 1', 'g', L('বেস কেস', 'base case')), B('q', 350, 34, 200, 52, '1 <= 1', 'g', ok), O('out', 350, 214, 230, 52, '')]),
    F(2, L('fact(1)-এর ফ্রেম সরে গেল। fact(2) পেল 1: 2 × 1 = <b>2</b> ফেরত দেয়।', 'fact(1)\'s frame is removed. fact(2) receives 1: returns 2 × 1 = <b>2</b>.'),
      [mainR, fb('f3', 154, '3 × fact(2)', 'y', L('অপেক্ষায়…', 'waiting…')), fb('f2', 94, '2 × 1 = 2', 'g', L('ফেরত দিচ্ছে', 'returning')), A('r1', 330, 60, 330, 92, 'g'), O('out', 350, 214, 230, 52, '')]),
    F(2, L('fact(3) পেল 2: 3 × 2 = <b>6</b> ফেরত দেয়।', 'fact(3) receives 2: returns 3 × 2 = <b>6</b>.'),
      [mainR, fb('f3', 154, '3 × 2 = 6', 'g', L('ফেরত দিচ্ছে', 'returning')), A('r1', 330, 120, 330, 152, 'g'), O('out', 350, 214, 230, 52, '')]),
    F(4, L('main পেল 6 আর ছাপল। স্ট্যাক আবার খালি। নামার পথে প্রশ্ন জমে, ফেরার পথে উত্তর।', 'main receives 6 and prints it. The stack is empty again. Questions pile up on the way down; answers come on the way back up.'),
      [fb('mn', 214, 'main', 'r', L('পেল 6', 'got 6')), O('out', 350, 214, 230, 52, '6')])
  ]
};

/* ---------- arrays: largest element ---------- */
SC.arrays = TR({
  t: L('সবচেয়ে বড় খোঁজা', 'Finding the largest'), speed: 3000,
  code: 'int a[5] = {7, 3, 9, 2, 9};\nint mx = a[0];\nfor (int i = 1; i < 5; i++)\n    if (a[i] > mx) mx = a[i];\nprintf("%d\\n", mx);',
  arr: { name: 'a', len: 5, init: [7, 3, 9, 2, 9] },
  steps: [
    { l: 0, c: L('৫টি int পাশাপাশি। সূচক <b>0 থেকে 4</b>, 5 নয়।', 'Five ints side by side. Indexes <b>0 to 4</b>, not 5.'), o: '' },
    { l: 1, c: L('শুরুতে প্রথমটাকেই "এখন পর্যন্ত সেরা" ধরি: mx = a[0] = 7।', 'Take the first one as "best so far": mx = a[0] = 7.'), v: { mx: 7 }, ag: [0] },
    { l: 3, c: L('i = 1: 3 &gt; 7? না।', 'i = 1: 3 &gt; 7? No.'), v: { i: 1 }, p: { i: 1 }, ah: [1], q: ['3 > 7', false] },
    { l: 3, c: L('i = 2: 9 &gt; 7? <b>হ্যাঁ!</b>', 'i = 2: 9 &gt; 7? <b>Yes!</b>'), v: { i: 2 }, p: { i: 2 }, ah: [2], q: ['9 > 7', true] },
    { l: 3, c: L('তাই mx = a[2] = 9।', 'So mx = a[2] = 9.'), v: { mx: 9 }, ag: [2] },
    { l: 3, c: L('i = 3: 2 &gt; 9? না।', 'i = 3: 2 &gt; 9? No.'), v: { i: 3 }, p: { i: 3 }, ah: [3], q: ['2 > 9', false] },
    { l: 3, c: L('i = 4: 9 &gt; 9? না, <b>সমান</b> হলে বদলায় না।', 'i = 4: 9 &gt; 9? No: <b>equal</b> does not replace.'), v: { i: 4 }, p: { i: 4 }, ah: [4], q: ['9 > 9', false] },
    { l: 2, c: L('i = 5: 5 &lt; 5 মিথ্যা, লুপ শেষ। a[5] কখনো ছোঁয়া হয়নি (সেটা অ্যারের বাইরে)।', 'i = 5: 5 &lt; 5 is false, the loop ends. a[5] was never touched (it is outside the array).'), v: { i: 5 }, p: { i: 5 }, q: ['5 < 5', false] },
    { l: 4, c: L('ফল <b>9</b>। mx = 0 দিয়ে শুরু করলে সব ঋণাত্মক অ্যারেতে ভুল উত্তর আসত; তাই a[0] দিয়ে শুরু।', 'Result <b>9</b>. Starting mx at 0 would be wrong for an all-negative array; that is why we start with a[0].'), v: { i: null }, p: { i: null }, o: '9', ag: [2] }
  ]
});

/* ---------- arr2d: grid → one long row ---------- */
const g2 = (k, t, x, y, sub, c) => B(k, x, y, 80, 56, t, c || 'r', sub);
const grid = (hl) => [
  g2('a', '1', 120, 30, '[0][0]'), g2('b', '2', 210, 30, '[0][1]'), g2('c', '3', 300, 30, '[0][2]'),
  g2('d', '4', 120, 96, '[1][0]'), g2('e', '5', 210, 96, '[1][1]'), g2('f', '6', 300, 96, '[1][2]', hl),
  T('r0', 105, 64, L('সারি 0', 'row 0'), 'm', 14, 'end'), T('r1', 105, 130, L('সারি 1', 'row 1'), 'm', 14, 'end')];
const row = (n, hl) => ['a', 'b', 'c', 'd', 'e', 'f'].map((k, i) => i < n ? g2(k, String(i + 1), 20 + i * 94, 190, '[' + Math.floor(i / 3) + '][' + i % 3 + ']  #' + i, i === 5 && hl ? 'y' : i < 3 ? 'r' : 's') : null).filter(Boolean);
SC.arr2d = {
  t: L('মেমরিতে 2D অ্যারে: আসলে একটা লম্বা সারি', 'A 2D array in memory: really one long row'),
  code: 'int m[2][3] = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n// m[1][2] = ?',
  frames: [
    F(0, L('আমরা ভাবি ২ সারি × ৩ কলামের একটা ছক।', 'We picture a grid of 2 rows × 3 columns.'), grid()),
    F(1, L('কিন্তু মেমরি একটা লম্বা সারি। আগে <b>সারি 0</b> পুরোটা বসে…', 'But memory is one long row. First all of <b>row 0</b> goes in…'),
      [...grid().filter(b => !'abc'.includes(b.k) && b.k !== 'r0'), ...row(3), T('ml', 20, 180, L('মেমরি →', 'memory →'), 'm', 13)]),
    F(2, L('…তারপর ঠিক পরেই <b>সারি 1</b>। একে বলে row-major ক্রম।', '…then <b>row 1</b> right after it. This is called row-major order.'),
      [...row(6), T('ml', 20, 180, L('মেমরি →', 'memory →'), 'm', 13)]),
    F(4, L('m[i][j] থাকে <b>i × কলাম + j</b> ঘরে। m[1][2] = 1 × 3 + 2 = ঘর #5 = <b>6</b>। তাই ফাংশনে 2D অ্যারে দিলে কলামের সংখ্যা লাগে।', 'm[i][j] sits at cell <b>i × columns + j</b>. m[1][2] = 1 × 3 + 2 = cell #5 = <b>6</b>. That is why passing a 2D array to a function needs the column count.'),
      [...row(6, true), T('ml', 20, 180, L('মেমরি →', 'memory →'), 'm', 13), B('q', 140, 60, 320, 64, '1 × 3 + 2 = 5', 'y', 'm[1][2] → #?'), A('qa', 400, 124, 480, 188, 'y')])
  ]
};

/* ---------- strings: two-index reverse ---------- */
SC.strings = TR({
  t: L('দুই সূচক দিয়ে উল্টানো', 'Reversing with two indexes'), speed: 2900,
  code: 'char s[] = "CODE";\nint i = 0, j = 3;\nwhile (i < j) {\n    char t = s[i]; s[i] = s[j]; s[j] = t;\n    i++; j--;\n}',
  arr: { name: 's', len: 5, init: ['C', 'O', 'D', 'E', '\\0'] },
  steps: [
    { l: 0, c: L('"CODE"-এর জন্য ৫ ঘর লাগে: শেষে <b>\\0</b> (স্ট্রিং শেষের চিহ্ন)।', '"CODE" needs 5 cells: the <b>\\0</b> at the end marks where the string stops.') },
    { l: 1, c: L('i প্রথম অক্ষরে, j শেষ অক্ষরে (\\0-এর আগে)।', 'i at the first letter, j at the last letter (before \\0).'), v: { i: 0, j: 3 }, p: { i: 0, j: 3 } },
    { l: 2, c: L('0 &lt; 3 সত্য।', '0 &lt; 3 is true.'), q: ['0 < 3', true] },
    { l: 3, c: L('t = s[0] = \'C\' (তুলে রাখি, নইলে হারাবে)।', 't = s[0] = \'C\' (keep it safe, or it is lost).'), v: { t: "'C'" }, ah: [0] },
    { l: 3, c: L('s[0] = s[3]: E আসে সামনে।', 's[0] = s[3]: E comes to the front.'), a: { 0: 'E' }, ah: [0, 3] },
    { l: 3, c: L('s[3] = t: C যায় শেষে।', 's[3] = t: C goes to the end.'), a: { 3: 'C' }, ah: [3] },
    { l: 4, c: L('i এগোয়, j পিছোয়: দুজনে মাঝের দিকে।', 'i moves right, j moves left: both head for the middle.'), v: { i: 1, j: 2 }, p: { i: 1, j: 2 } },
    { l: 2, c: L('1 &lt; 2 সত্য।', '1 &lt; 2 is true.'), q: ['1 < 2', true] },
    { l: 3, c: L('O আর D অদলবদল।', 'Swap O and D.'), v: { t: "'O'" }, a: { 1: 'D', 2: 'O' }, ah: [1, 2] },
    { l: 4, c: L('i = 2, j = 1।', 'i = 2, j = 1.'), v: { i: 2, j: 1 }, p: { i: 2, j: 1 } },
    { l: 2, c: L('2 &lt; 1 মিথ্যা: থামো। ফল <b>EDOC</b>, আর \\0 যেখানে ছিল সেখানেই।', '2 &lt; 1 is false: stop. Result <b>EDOC</b>, and \\0 stays where it was.'), q: ['2 < 1', false], ag: [0, 1, 2, 3] }
  ]
});

/* ---------- pointers: swap ---------- */
const mF = B('mf', 20, 20, 260, 210, '', 'm', L('main()-এর ফ্রেম', 'main() frame'));
const sF = B('sf', 320, 20, 260, 210, '', 'm', L('swap()-এর ফ্রেম', 'swap() frame'));
const xB = (t, c) => B('x', 35, 140, 110, 64, t, c || 'r', 'x · @100');
const yB = (t, c) => B('y', 155, 140, 110, 64, t, c || 'r', 'y · @104');
const pa = (c) => [B('a', 335, 140, 110, 64, '100', 's', 'a (int *)'), B('b', 455, 140, 110, 64, '104', 's', 'b (int *)'), A('aa', 385, 138, 95, 138, c && c[0] || 's', .28), A('ab', 505, 138, 215, 138, c && c[1] || 's', .2)];
SC.pointers = {
  t: L('swap(&x, &y) ভেতরে কী করে', 'What swap(&x, &y) does inside'),
  code: 'void swap(int *a, int *b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n// main: x = 3, y = 8; swap(&x, &y);',
  frames: [
    F(5, L('main-এ x = 3 (ঠিকানা 100), y = 8 (ঠিকানা 104)।', 'In main, x = 3 (address 100) and y = 8 (address 104).'), [mF, xB('3'), yB('8')]),
    F(5, L('swap(&x, &y): swap মান নয়, <b>ঠিকানা</b> পায়। a আর b তীর দিয়ে x আর y-কে দেখায়।', 'swap(&x, &y): swap receives <b>addresses</b>, not values. a and b point at x and y.'), [mF, xB('3'), yB('8'), sF, ...pa()]),
    F(1, L('<b>t = *a</b>: a-র তীর ধরে x-এ গিয়ে পড়ে: t = 3।', '<b>t = *a</b>: follow a\'s arrow to x and read it: t = 3.'), [mF, xB('3', 'y'), yB('8'), sF, ...pa(['y']), B('t', 395, 54, 110, 56, '3', 'y', 't')]),
    F(2, L('<b>*a = *b</b>: b-র তীর ধরে 8 পড়ে, a-র তীর ধরে x-এ লেখে। <b>main-এর x নিজেই</b> 8 হলো!', '<b>*a = *b</b>: read 8 through b\'s arrow, write it through a\'s arrow. <b>main\'s x itself</b> becomes 8!'), [mF, xB('8', 'g'), yB('8', 'y'), sF, ...pa(['g', 'y']), B('t', 395, 54, 110, 56, '3', 's', 't')]),
    F(3, L('<b>*b = t</b>: t-এর 3 যায় b-র তীর ধরে y-এ।', '<b>*b = t</b>: t\'s 3 goes through b\'s arrow into y.'), [mF, xB('8'), yB('3', 'g'), sF, ...pa([0, 'g']), B('t', 395, 54, 110, 56, '3', 'y', 't')]),
    F(4, L('swap শেষ, তার ফ্রেম মুছে গেল, কিন্তু বদলটা থেকে গেল: <b>x = 8, y = 3</b> ✓ ঠিকানা না দিলে swap শুধু কপি বদলাত।', 'swap ends and its frame is wiped, but the change stays: <b>x = 8, y = 3</b> ✓ Without addresses, swap would only swap copies.'), [mF, xB('8', 'g'), yB('3', 'g')])
  ]
};

/* ---------- ptrarith ---------- */
SC.ptrarith = TR({
  t: L('*p++ ধাপে ধাপে', '*p++ step by step'),
  code: 'int a[4] = {5, 8, 13, 21};\nint *p = a, s = 0;\nwhile (p < a + 4)\n    s += *p++;\n// s = 47',
  arr: { name: 'a', len: 4, init: [5, 8, 13, 21] }, sub: { p: L('p (ঠিকানা)', 'p (address)') },
  steps: [
    { l: 0, c: L('৪টি int, প্রতিটি ৪ বাইট: ঠিকানা 1000, 1004, 1008, 1012।', 'Four ints, 4 bytes each: at addresses 1000, 1004, 1008, 1012.') },
    { l: 1, c: L('p = a: প্রথম ঘরের ঠিকানা (1000)। s = 0।', 'p = a: the first cell\'s address (1000). s = 0.'), v: { p: '1000', s: 0 }, p: { p: 0 } },
    { l: 2, c: L('p &lt; a + 4 (1016)? সত্য।', 'p &lt; a + 4 (1016)? True.'), q: ['1000 < 1016', true] },
    { l: 3, c: L('<b>*p</b> আগে পড়া হয় (5), s = 5…', '<b>*p</b> is read first (5), s = 5…'), v: { s: 5 }, ah: [0] },
    { l: 3, c: L('…তারপর <b>p++</b>: p এক <b>ঘর</b> এগোয়, মানে ৪ বাইট: 1004।', '…then <b>p++</b>: p moves one <b>element</b>, that is 4 bytes: 1004.'), v: { p: '1004' }, p: { p: 1 } },
    { l: 3, c: L('আবার: s = 5 + 8 = 13, p = 1008।', 'Again: s = 5 + 8 = 13, p = 1008.'), v: { s: 13, p: '1008' }, p: { p: 2 }, ah: [1] },
    { l: 3, c: L('s = 13 + 13 = 26, p = 1012।', 's = 13 + 13 = 26, p = 1012.'), v: { s: 26, p: '1012' }, p: { p: 3 }, ah: [2] },
    { l: 3, c: L('s = 26 + 21 = 47, p = 1016: অ্যারের ঠিক <b>এক ঘর পরে</b>।', 's = 26 + 21 = 47, p = 1016: <b>one past</b> the end of the array.'), v: { s: 47, p: '1016' }, p: { p: 4 }, ah: [3] },
    { l: 2, c: L('1016 &lt; 1016 মিথ্যা: থামো। শেষের পরের ঠিকানা তুলনা করা বৈধ, কিন্তু *p পড়া নয়!', '1016 &lt; 1016 is false: stop. Comparing with one-past-the-end is valid; reading *p there is not!'), q: ['1016 < 1016', false] }
  ]
});

/* ---------- malloc ---------- */
const stk = B('stk', 20, 20, 200, 200, '', 'm', L('স্ট্যাক (ভেরিয়েবল)', 'stack (variables)'));
const hp = B('hp', 270, 20, 310, 200, '', 'm', L('হিপ (malloc-এর জায়গা)', 'heap (malloc\'s space)'));
const cells = (v, c) => v.map((x, i) => B('h' + i, 290 + i * 94, 110, 84, 60, x, c, 'a[' + i + ']'));
SC.malloc = {
  t: L('malloc থেকে free পর্যন্ত', 'From malloc to free'),
  code: 'int n = 3;\nint *a = malloc(n * sizeof *a);\nif (a == NULL) return 1;\na[0] = 7; a[1] = 8; a[2] = 9;\nfree(a);\na = NULL;',
  frames: [
    F(0, L('n = 3: সাধারণ ভেরিয়েবল থাকে <b>স্ট্যাকে</b>।', 'n = 3: ordinary variables live on the <b>stack</b>.'), [stk, hp, B('n', 40, 60, 160, 56, '3', 'r', 'n')]),
    F(1, L('malloc <b>হিপ</b> থেকে 3 × 4 = 12 বাইট আনে (ধরি ঠিকানা 5000)। a শুধু ঠিকানাটা রাখে। ভেতরে এখনো আবর্জনা।', 'malloc gets 3 × 4 = 12 bytes from the <b>heap</b> (say at 5000). a only holds that address. Garbage inside for now.'),
      [stk, hp, B('n', 40, 60, 160, 56, '3', 'r', 'n'), B('a', 40, 140, 160, 60, '5000', 's', 'a (int *)'), ...cells(['?', '?', '?'], 'm'), T('ad', 290, 96, '@5000 · 12 B', 'm', 13), A('ar', 200, 170, 288, 150, 's')]),
    F(2, L('NULL যাচাই: মেমরি না পেলে malloc NULL দেয়; তখন ব্যবহার নয়, থামো।', 'The NULL check: when memory runs out malloc returns NULL; then stop, never use it.'),
      [stk, hp, B('n', 40, 60, 160, 56, '3', 'r', 'n'), B('a', 40, 140, 160, 60, '5000', 'g', L('NULL নয় ✓', 'not NULL ✓')), ...cells(['?', '?', '?'], 'm'), T('ad', 290, 96, '@5000 · 12 B', 'm', 13), A('ar', 200, 170, 288, 150, 's')]),
    F(3, L('অ্যারের মতোই ব্যবহার: a[0] = 7, a[1] = 8, a[2] = 9।', 'Used just like an array: a[0] = 7, a[1] = 8, a[2] = 9.'),
      [stk, hp, B('n', 40, 60, 160, 56, '3', 'r', 'n'), B('a', 40, 140, 160, 60, '5000', 's', 'a (int *)'), ...cells(['7', '8', '9'], 'r'), T('ad', 290, 96, '@5000 · 12 B', 'm', 13), A('ar', 200, 170, 288, 150, 's')]),
    F(4, L('<b>free(a)</b>: ব্লক ফেরত গেল। কিন্তু a এখনো 5000 রাখে: <b>ঝুলন্ত পয়েন্টার</b> (dangling)। এখন a[0] পড়া বিপজ্জনক!', '<b>free(a)</b>: the block is returned. But a still holds 5000: a <b>dangling pointer</b>. Reading a[0] now is dangerous!'),
      [stk, hp, B('n', 40, 60, 160, 56, '3', 'r', 'n'), B('a', 40, 140, 160, 60, '5000', 'x', L('ঝুলন্ত!', 'dangling!')), B('fr', 290, 110, 272, 60, L('ফেরত দেওয়া', 'returned'), 'm', '', .5), A('ar', 200, 170, 288, 150, 'x')]),
    F(5, L('<b>a = NULL</b>: এখন ভুলে ব্যবহার করলে সাথে সাথে ধরা পড়বে, আর free(NULL) নিরাপদ।', '<b>a = NULL</b>: any accidental use now fails loudly, and free(NULL) is harmless.'),
      [stk, hp, B('n', 40, 60, 160, 56, '3', 'r', 'n'), B('a', 40, 140, 160, 60, 'NULL', 'g', 'a (int *)')])
  ]
};

/* ---------- struct ---------- */
const sA = (x, c) => [B('sa', 20, 20, 300, 130, '', 'r', L('struct Point a · @2000 · 8 B', 'struct Point a · @2000 · 8 B')), B('ax', 40, 64, 125, 64, x, c || 'r', 'a.x'), B('ay', 180, 64, 125, 64, '4', 'r', 'a.y')];
SC.struct = {
  t: L('. বনাম ->', '. versus ->'),
  code: 'struct Point { int x, y; };\nstruct Point a = {3, 4};\nstruct Point *p = &a;\np->x = 10;\n// a = {10, 4}',
  frames: [
    F(0, L('struct শুধু একটা <b>নকশা</b>: "Point মানে দুটো int"। এখনো কোনো মেমরি নেওয়া হয়নি।', 'A struct is only a <b>blueprint</b>: "a Point is two ints". No memory is taken yet.'), [B('bp', 20, 20, 300, 64, '{ int x; int y; }', 'm', L('নকশা: struct Point', 'blueprint: struct Point'))]),
    F(1, L('<b>a</b> সেই নকশায় তৈরি: দুটো int পাশাপাশি, মোট ৮ বাইট। ভেতরের অংশ পড়তে <b>a.x</b>, <b>a.y</b>।', '<b>a</b> is built from it: two ints side by side, 8 bytes in total. Reach inside with <b>a.x</b>, <b>a.y</b>.'), sA('3')),
    F(2, L('p রাখে a-র ঠিকানা (2000)।', 'p holds a\'s address (2000).'), [...sA('3'), B('p', 400, 170, 170, 64, '2000', 's', 'p (struct Point *)'), A('ap', 400, 200, 300, 152, 's', .2)]),
    F(3, L('<b>p->x</b> মানে "p যে struct দেখায় তার x", একই কথা <b>(*p).x</b>। তীর ধরে a.x-এ যাই…', '<b>p->x</b> means "the x of the struct p points to", the same as <b>(*p).x</b>. Follow the arrow to a.x…'), [...sA('3', 'y'), B('p', 400, 170, 170, 64, '2000', 's', 'p (struct Point *)'), A('ap', 400, 200, 102, 130, 'y', .25), B('q', 400, 40, 180, 64, 'p->x', 'y', '= (*p).x')]),
    F(3, L('…আর লিখি 10। a.x নিজেই বদলাল। (p.x লেখা ভুল: p পয়েন্টার, struct নয়।)', '…and write 10. a.x itself changed. (p.x is an error: p is a pointer, not a struct.)'), [...sA('10', 'g'), B('p', 400, 170, 170, 64, '2000', 's', 'p (struct Point *)'), A('ap', 400, 200, 102, 130, 'g', .25)])
  ]
};

/* ---------- union ---------- */
const bx = (n, z) => 30 + n * (z || 22);
const seg = (k, a, b, y, t, c, sub, z) => B(k, bx(a, z), y, (b - a) * (z || 22), 56, t, c, sub);
const ruler = [0, 4, 8, 16, 24].map(n => T('r' + n, bx(n), 22, String(n), 'm', 13, 'middle'));
const ruler2 = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => T('q' + n, bx(n, 60), 22, String(n), 'm', 13, 'middle'));
SC.union = {
  t: L('মেমরিতে struct বনাম union', 'struct versus union in memory'),
  code: 'struct S { int i; double d; char c; };\nunion  U { int i; double d; char c; };\n// sizeof(struct S) = 24\n// sizeof(union U)  = 8\nu.i = 65;    // now u.c == \'A\'',
  frames: [
    F(0, L('<b>struct:</b> সদস্যরা পাশাপাশি, প্রত্যেকের নিজের জায়গা। double ৮-এর গুণিতকে বসতে চায়, তাই ফাঁকা <b>padding</b>: মোট 24 বাইট।', '<b>struct:</b> members side by side, each with its own place. A double wants a multiple-of-8 address, so empty <b>padding</b> appears: 24 bytes total.'),
      [...ruler, seg('i', 0, 4, 40, 'int i', 'r', '4 B'), seg('p1', 4, 8, 40, '', 'm', 'pad'), seg('d', 8, 16, 40, 'double d', 's', '8 B'), seg('c', 16, 17, 40, 'c', 'y', ''), seg('p2', 17, 24, 40, '', 'm', 'pad')]),
    F(1, L('<b>union:</b> তিনজনই <b>একই</b> বাইটগুলোতে, শুরু 0 থেকে। মাপ = সবচেয়ে বড়টার মাপ = 8।', '<b>union:</b> all three sit on the <b>same</b> bytes, starting at 0. Size = the largest member = 8.'),
      [...ruler2, seg('d', 0, 8, 40, 'double d', 's', '8 B', 60), seg('i', 0, 4, 106, 'int i', 'r', '4 B', 60), seg('c', 0, 1, 172, 'c', 'y', '1 B', 60)]),
    F(4, L('<b>u.i = 65</b> লিখলাম। c প্রথম বাইটটাই, আর সেখানে 65 = <b>\'A\'</b>! d-এর বাইটও বদলেছে, তাই d এখন অর্থহীন। একসাথে একজনই সঠিক।', 'Write <b>u.i = 65</b>. c is the very first byte, and it now holds 65 = <b>\'A\'</b>! d\'s bytes changed too, so d is now nonsense. Only one member is valid at a time.'),
      [...ruler2, seg('d2', 0, 8, 40, '?? ?? ??', 'm', L('d: আবর্জনা', 'd: garbage'), 60), seg('i2', 0, 4, 106, '65', 'g', 'u.i', 60), seg('c2', 0, 1, 172, "'A'", 'g', 'u.c', 60)])
  ]
};

/* ---------- preproc ---------- */
SC.preproc = {
  t: L('প্রিপ্রসেসের পরে কোড কেমন হয়', 'What the code looks like after preprocessing'),
  code: '#define N 3\n#define SQ(x) ((x) * (x))\n#ifdef DEBUG\n  puts("debug");\n#endif\nint a[N];  int y = SQ(2 + 1);',
  frames: [
    F(0, L('প্রিপ্রসেসর ওপর থেকে পড়ে আর একটা টেবিলে মনে রাখে: <b>N → 3</b>।', 'The preprocessor reads from the top and notes in a table: <b>N → 3</b>.'), [B('tb', 20, 20, 560, 60, 'N → 3', 's', L('ম্যাক্রো টেবিল', 'macro table'))]),
    F(1, L('আরও একটা: <b>SQ(x) → ((x) * (x))</b>।', 'One more: <b>SQ(x) → ((x) * (x))</b>.'), [B('tb', 20, 20, 560, 60, 'N → 3   SQ(x) → ((x) * (x))', 's', L('ম্যাক্রো টেবিল', 'macro table'))]),
    F(2, L('DEBUG কি সংজ্ঞায়িত? <b>না</b>। তাই #ifdef থেকে #endif পর্যন্ত পুরোটা <b>মুছে যায়</b>: কম্পাইলার দেখেই না।', 'Is DEBUG defined? <b>No</b>. So everything from #ifdef to #endif is <b>removed</b>: the compiler never sees it.'),
      [B('tb', 20, 20, 560, 60, 'N → 3   SQ(x) → ((x) * (x))', 's', L('ম্যাক্রো টেবিল', 'macro table')), B('q', 20, 110, 200, 60, 'DEBUG?', 'x', L('সংজ্ঞায়িত নয়', 'not defined')), B('d', 250, 110, 330, 60, 'puts("debug");', 'x', L('মুছে ফেলা হলো', 'deleted'), .45)]),
    F(5, L('শেষ লাইন: আগে যা লেখা…', 'The last line, as written…'),
      [B('tb', 20, 20, 560, 60, 'N → 3   SQ(x) → ((x) * (x))', 's', L('ম্যাক্রো টেবিল', 'macro table')), B('b4', 20, 110, 560, 60, 'int a[N];  int y = SQ(2 + 1);', 'r', L('আগে', 'before'))]),
    F(5, L('…আর বদলের পরে: <b>int a[3]; int y = ((2 + 1) * (2 + 1));</b> কম্পাইলার শুধু এটাই পায়। নিজে দেখতে: <code>gcc -E main.c</code>।', '…and after replacing: <b>int a[3]; int y = ((2 + 1) * (2 + 1));</b> This is all the compiler gets. See it yourself: <code>gcc -E main.c</code>.'),
      [B('tb', 20, 20, 560, 60, 'N → 3   SQ(x) → ((x) * (x))', 's', L('ম্যাক্রো টেবিল', 'macro table')), B('b4', 20, 110, 560, 60, 'int a[N];  int y = SQ(2 + 1);', 'm', L('আগে', 'before')), A('ba', 300, 170, 300, 196, 'g'), B('af', 20, 200, 560, 60, 'int a[3];  int y = ((2+1) * (2+1));', 'g', L('কম্পাইলার যা দেখে', 'what the compiler sees'))])
  ]
};

/* ---------- args ---------- */
const term = O('cmd', 20, 20, 560, 50, '$ ./app hello 42', L('টার্মিনাল', 'terminal'));
const av = (i, t, c) => B('a' + i, 20, 130 + i * 46, 130, 40, t, c || 's');
const st = (i, t, c) => B('s' + i, 300, 130 + i * 46, 180, 40, t, c || 'g');
const ar = (i) => A('p' + i, 150, 150 + i * 46, 298, 150 + i * 46, 's');
SC.args = {
  t: L('মেমরিতে argv', 'argv in memory'),
  code: '$ ./app hello 42\nargc = 3\nargv[0] → "./app"\nargv[1] → "hello"\nargv[2] → "42"\nargv[3] = NULL',
  frames: [
    F(0, L('শেল লাইনটা ফাঁকা দিয়ে <b>শব্দে</b> ভাগ করে: ./app, hello, 42।', 'The shell splits the line into <b>words</b> at the spaces: ./app, hello, 42.'), [term]),
    F(1, L('<b>argc = 3</b>: কয়টা শব্দ, প্রোগ্রামের নামসহ।', '<b>argc = 3</b>: how many words, including the program name.'), [term, B('c', 20, 80, 130, 40, 'argc = 3', 'r')]),
    F(2, L('argv[0] দেখায় প্রোগ্রামের নামের স্ট্রিং।', 'argv[0] points to the string with the program name.'), [term, B('c', 20, 80, 130, 40, 'argc = 3', 'r'), av(0, 'argv[0]'), ar(0), st(0, '"./app"')]),
    F(4, L('argv[1], argv[2]: বাকি শব্দগুলো। argv আসলে <b>char *-এর অ্যারে</b>: প্রতিটা ঘরে একটা স্ট্রিংয়ের ঠিকানা।', 'argv[1], argv[2]: the other words. argv is really an <b>array of char *</b>: each cell holds the address of a string.'),
      [term, B('c', 20, 80, 130, 40, 'argc = 3', 'r'), av(0, 'argv[0]'), ar(0), st(0, '"./app"'), av(1, 'argv[1]'), ar(1), st(1, '"hello"'), av(2, 'argv[2]'), ar(2), st(2, '"42"')]),
    F(5, L('শেষে <b>argv[3] = NULL</b>: তালিকা কোথায় শেষ, সেটা বোঝাতে।', 'Finally <b>argv[3] = NULL</b>: marking where the list ends.'),
      [term, B('c', 20, 80, 130, 40, 'argc = 3', 'r'), av(0, 'argv[0]'), ar(0), st(0, '"./app"'), av(1, 'argv[1]'), ar(1), st(1, '"hello"'), av(2, 'argv[2]'), ar(2), st(2, '"42"'), av(3, 'NULL', 'm')]),
    F(4, L('সাবধান: <b>"42" এখনো স্ট্রিং</b> (অক্ষর \'4\' আর \'2\'), সংখ্যা নয়! হিসাবের আগে <code>atoi</code> বা <code>strtol</code> দিয়ে বদলাতে হয়।', 'Careful: <b>"42" is still a string</b> (the characters \'4\' and \'2\'), not a number! Convert it with <code>atoi</code> or <code>strtol</code> before doing maths.'),
      [term, B('c', 20, 80, 130, 40, 'argc = 3', 'r'), av(0, 'argv[0]'), ar(0), st(0, '"./app"'), av(1, 'argv[1]'), ar(1), st(1, '"hello"'), av(2, 'argv[2]'), ar(2), st(2, '"42"', 'y'), av(3, 'NULL', 'm'), A('cv', 480, 242, 506, 242, 'y'), B('n', 508, 214, 72, 56, '42', 'g', 'int')])
  ]
};

/* ---------- files: buffer and disk ---------- */
const prog = B('pg', 20, 20, 250, 200, '', 'm', L('তোমার প্রোগ্রাম (RAM)', 'your program (RAM)'));
const disk = (t, sub, c) => B('dk', 340, 90, 240, 70, t, c || 'i', sub);
SC.files = {
  t: L('fprintf কোথায় লেখে: বাফার, তারপর ডিস্ক', 'Where fprintf writes: a buffer, then the disk'),
  code: 'FILE *f = fopen("notes.txt", "w");\nfprintf(f, "Hi\\n");\nfprintf(f, "Bye\\n");\nfclose(f);',
  frames: [
    F(0, L('fopen ফাইলটা তৈরি করে ("w" থাকলে খালি করে) আর একটা <b>হাতল</b> দেয়: f।', 'fopen creates the file ("w" empties it if it exists) and gives a <b>handle</b>: f.'),
      [prog, B('f', 40, 60, 140, 56, 'FILE *', 's', 'f'), A('fa', 180, 88, 338, 120, 's', -.1), disk('notes.txt', L('ডিস্ক · 0 বাইট', 'disk · 0 bytes'))]),
    F(1, L('fprintf সরাসরি ডিস্কে লেখে না: আগে মেমরির <b>বাফারে</b> জমায় (দ্রুত)।', 'fprintf does not write to the disk directly: it first collects in a memory <b>buffer</b> (faster).'),
      [prog, B('f', 40, 60, 140, 56, 'FILE *', 's', 'f'), A('fa', 180, 88, 338, 120, 's', -.1), B('bf', 40, 140, 210, 60, 'Hi⏎', 'y', L('বাফার', 'buffer')), disk('notes.txt', L('ডিস্ক · 0 বাইট', 'disk · 0 bytes'))]),
    F(2, L('আরও জমল। ডিস্কে এখনো <b>কিছুই</b> নেই! এখন ক্র্যাশ হলে লেখা হারাত।', 'More collects. Still <b>nothing</b> on the disk! A crash now would lose the text.'),
      [prog, B('f', 40, 60, 140, 56, 'FILE *', 's', 'f'), A('fa', 180, 88, 338, 120, 's', -.1), B('bf', 40, 140, 210, 60, 'Hi⏎Bye⏎', 'y', L('বাফার', 'buffer')), disk('notes.txt', L('ডিস্ক · 0 বাইট', 'disk · 0 bytes'))]),
    F(3, L('<b>fclose</b>: বাফার খালি করে সব ডিস্কে লেখে (flush), তারপর হাতল বন্ধ। এখন ফাইলে 7 বাইট। তাই fclose ভুলবেন না!', '<b>fclose</b>: empties the buffer onto the disk (a flush), then closes the handle. The file now has 7 bytes. That is why you must not forget fclose!'),
      [prog, A('fl', 250, 170, 338, 140, 'g'), disk('Hi⏎Bye⏎', L('notes.txt · 7 বাইট', 'notes.txt · 7 bytes'), 'g')])
  ]
};

/* ---------- bits: masks ---------- */
const bitsRow = (k, y, val, name, c, hi) => {
  const out = [];
  for (let b = 7; b >= 0; b--) out.push(B(k + b, 110 + (7 - b) * 52, y, 46, 46, String(val >> b & 1), hi && hi.includes(b) ? 'y' : (val >> b & 1) ? c : 'i', y === 30 ? 'b' + b : ''));
  out.push(T(k + 'n', 100, y + 30, name, c === 'i' ? 'm' : c, 14, 'end'));
  out.push(T(k + 'v', 530, y + 30, '= ' + val, c === 'i' ? 'm' : c, 15));
  return out;
};
SC.bits = {
  t: L('মাস্ক দিয়ে একটা বিট সেট, ক্লিয়ার আর উল্টানো', 'Setting, clearing and flipping one bit with a mask'),
  code: 'unsigned x = 41;        // 0010 1001\nx = x | (1u << 1);      // set bit 1\nx = x & ~(1u << 3);     // clear bit 3\nx = x ^ (1u << 7);      // flip bit 7',
  frames: [
    F(0, L('41 = 32 + 8 + 1, বাইনারিতে <b>0010 1001</b>। প্রতিটি ঘর একটা সুইচ।', '41 = 32 + 8 + 1, in binary <b>0010 1001</b>. Each cell is a switch.'), bitsRow('x', 30, 41, 'x', 'r')),
    F(1, L('মাস্ক <b>1u &lt;&lt; 1</b>: শুধু বিট 1 জ্বলা।', 'The mask <b>1u &lt;&lt; 1</b>: only bit 1 is on.'), [...bitsRow('x', 30, 41, 'x', 'r'), ...bitsRow('m2_', 100, 2, 'mask', 's')]),
    F(1, L('<b>OR (|)</b>: যেকোনো একটা 1 হলে 1। বিট 1 চালু হলো, বাকিরা যেমন ছিল: 43।', '<b>OR (|)</b>: 1 if either is 1. Bit 1 turns on, the rest stay as they were: 43.'), [...bitsRow('x', 30, 43, 'x', 'r', [1]), ...bitsRow('m2_', 100, 2, 'mask', 's')]),
    F(2, L('মাস্ক <b>~(1u &lt;&lt; 3)</b>: বিট 3 ছাড়া সব 1।', 'The mask <b>~(1u &lt;&lt; 3)</b>: every bit 1 except bit 3.'), [...bitsRow('x', 30, 43, 'x', 'r'), ...bitsRow('m247_', 100, 247, 'mask', 's')]),
    F(2, L('<b>AND (&amp;)</b>: দুটোই 1 হলে তবে 1। মাস্কের 0 বিট 3 নিভিয়ে দিল: 35।', '<b>AND (&amp;)</b>: 1 only if both are 1. The mask\'s 0 switches bit 3 off: 35.'), [...bitsRow('x', 30, 35, 'x', 'r', [3]), ...bitsRow('m247_', 100, 247, 'mask', 's')]),
    F(3, L('মাস্ক <b>1u &lt;&lt; 7</b>, আর <b>XOR (^)</b>: আলাদা হলে 1। বিট 7 উল্টে গেল: 0 → 1, তাই 163।', 'The mask <b>1u &lt;&lt; 7</b>, and <b>XOR (^)</b>: 1 if they differ. Bit 7 flips: 0 → 1, giving 163.'), [...bitsRow('x', 30, 163, 'x', 'r', [7]), ...bitsRow('m128_', 100, 128, 'mask', 's')])
  ]
};

/* ---------- project ---------- */
SC.project = {
  t: L('প্রোগ্রামের নকশা', 'The program\'s design'),
  code: 'struct Student { id, name, marks[3] };\nstruct Book { a, n, cap };\nmenu → add / find / rank / …\nload() first, save() last',
  frames: [
    F(0, L('একজন ছাত্র = একটা struct।', 'One student = one struct.'), [B('st', 20, 30, 230, 64, '1 · Rahim · 78 65 90', 'r', 'struct Student')]),
    F(1, L('সবাই মিলে একটা "খাতা": ডাইনামিক অ্যারে। n = কতজন আছে, cap = কতজনের জায়গা।', 'Together they form a "book": a dynamic array. n = how many there are, cap = how many fit.'),
      [B('st', 20, 30, 230, 64, '1 · Rahim · 78 65 90', 'r', 'struct Student'), B('bk', 20, 130, 160, 64, 'n = 3, cap = 4', 's', 'struct Book'), ...[0, 1, 2, 3].map(i => B('s' + i, 230 + i * 88, 130, 80, 64, i < 3 ? 'S' + (i + 1) : '·', i < 3 ? 'r' : 'm', i < 3 ? '' : L('খালি', 'free'))), A('ba', 180, 162, 228, 162, 's')]),
    F(1, L('ভরে গেলে <b>realloc</b> জায়গা দ্বিগুণ করে (cap = 8)।', 'When full, <b>realloc</b> doubles the space (cap = 8).'),
      [B('bk', 20, 130, 160, 64, 'n = 5, cap = 8', 's', 'struct Book'), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => B('t' + i, 230 + i * 44, 130, 40, 64, i < 5 ? 'S' : '·', i < 5 ? 'r' : 'm')), A('ba', 180, 162, 228, 162, 's')]),
    F(2, L('মেনু প্রতিটা কাজ আলাদা ফাংশনে পাঠায়: ছোট, একটা দায়িত্ব।', 'The menu sends each task to its own function: small, one job each.'),
      [B('m', 230, 20, 140, 56, 'menu', 'y'), ...['add', 'find', 'rank', 'save'].map((f, i) => B('f' + i, 30 + i * 140, 140, 120, 52, f, 'g')), ...[0, 1, 2, 3].map(i => A('fa' + i, 300, 76, 90 + i * 140, 138, 'm'))]),
    F(3, L('শুরুতে load, শেষে save: ডেটা প্রোগ্রাম বন্ধের পরেও বেঁচে থাকে।', 'load at the start, save at the end: the data outlives the program.'),
      [B('bk', 20, 60, 220, 64, 'Book', 's', 'RAM'), B('fl', 360, 60, 220, 64, 'students.csv', 'r', L('ডিস্ক', 'disk')), A('sv', 240, 80, 358, 80, 'y'), A('ld', 358, 106, 240, 106, 'g'), T('t1', 300, 70, 'save', 'y', 13, 'middle'), T('t2', 300, 128, 'load', 'g', 13, 'middle')])
  ]
};
}
