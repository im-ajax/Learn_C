/* ======================= অনলাইন জাজ + ভুলের ব্যাখ্যা / Online judge + mistake explainer =======================
   JUDGE.judge(prob, code, opt)  : সব টেস্ট এক অনুরোধে চালায় (fork দিয়ে প্রতিটি টেস্ট আলাদা প্রসেসে), না হলে টেস্ট-প্রতি অনুরোধ
   JUDGE.explainRun(r, code, in) : যেকোনো রানের ফল দেখে কম্পাইল এরর / ক্র্যাশ / সাধারণ ভুলের সহজ ব্যাখ্যা (HTML)
   JUDGE.resultHTML(res, prob)   : টেস্ট টেবিল + প্রথম ভুল টেস্ট + ভুলের কারণ */
{
const JT = window.JT || {};

/* ---------------- ছোট সাহায্যকারী ---------------- */
const strip = code => code                                     // কমেন্ট আর স্ট্রিং মুছে ফেলো (লাইন নম্বর ঠিক রেখে)
  .replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '))
  .replace(/\/\/[^\n]*/g, m => ' '.repeat(m.length))
  .replace(/"(?:\\.|[^"\\\n])*"/g, m => '"' + ' '.repeat(Math.max(0, m.length - 2)) + '"')
  .replace(/'(?:\\.|[^'\\\n])*'/g, m => "'" + ' '.repeat(Math.max(0, m.length - 2)) + "'");
const lineOf = (code, idx) => code.slice(0, idx).split('\n').length;
const code1 = s => '<code>' + esc(s) + '</code>';
const HEADERS = {
  'stdio.h': 'printf scanf puts gets fgets fputs putchar getchar fopen fclose fprintf fscanf fread fwrite fseek ftell rewind feof ferror perror sprintf snprintf sscanf fgetc fputc getc putc remove rename tmpfile setvbuf fflush',
  'stdlib.h': 'malloc calloc realloc free exit atoi atof atol strtol strtod strtoul abs labs llabs rand srand qsort bsearch system getenv div',
  'string.h': 'strlen strcpy strncpy strcat strncat strcmp strncmp strchr strrchr strstr strtok memset memcpy memmove memcmp strdup strerror strspn strcspn strpbrk',
  'math.h': 'sqrt pow fabs floor ceil round sin cos tan asin acos atan atan2 exp log log10 log2 fmod hypot cbrt trunc fmin fmax',
  'ctype.h': 'isalpha isdigit isalnum isspace isupper islower toupper tolower ispunct isxdigit isprint',
  'time.h': 'time clock difftime localtime gmtime strftime mktime ctime',
  'stdbool.h': 'bool true false', 'limits.h': 'INT_MAX INT_MIN LONG_MAX LLONG_MAX UINT_MAX CHAR_BIT CHAR_MAX SHRT_MAX', 'assert.h': 'assert', 'stdint.h': 'int32_t int64_t uint8_t uint32_t uint64_t int8_t int16_t uint16_t', 'float.h': 'DBL_MAX FLT_MAX DBL_EPSILON FLT_EPSILON'
};
const headerFor = fn => { for (const h in HEADERS) if (HEADERS[h].split(' ').includes(fn)) return h; return null; };

/* ---------------- gcc বার্তা → সহজ ব্যাখ্যা ----------------
   প্রতিটি নিয়ম: [regex (gcc বার্তার ওপর), (m, ctx) => {t: শিরোনাম, w: কেন হলো, f: কীভাবে ঠিক করবেন}] */
const RULES = [
  [/expected (?:',' or )?';' (?:before|at end of)(.*)/, m => ({ t: L('সেমিকোলন (;) নেই', 'A semicolon (;) is missing'),
    w: L('সি-তে প্রতিটি স্টেটমেন্ট (ঘোষণা, অ্যাসাইনমেন্ট, printf, return…) <b>;</b> দিয়ে শেষ হতে হয়। কম্পাইলার ভুলটা ধরে পরের জিনিসটা দেখার পর, তাই যে লাইন দেখাচ্ছে তার <b>আগের লাইনের শেষটাও</b> দেখুন।', 'In C every statement (a declaration, an assignment, printf, return…) must end with <b>;</b>. The compiler only notices when it reaches the next thing, so also check the <b>end of the line before</b> the one it points to.'),
    f: L('যে লাইনে দেখাচ্ছে তার আগের স্টেটমেন্টের শেষে ; বসান। যেমন: ', 'Put a ; at the end of the statement before it. For example: ') + code1('int x = 5;') }) ],
  [/expected '=', ',', ';', 'asm' or '__attribute__' before/, () => ({ t: L('ঘোষণার পরে সেমিকোলন (;) নেই', 'A semicolon (;) is missing after a declaration'),
    w: L('আগের লাইনে একটা ঘোষণা (যেমন <code>int a, b</code>) ; ছাড়া শেষ হয়েছে, তাই কম্পাইলার পরের লাইনটাকেও একই ঘোষণার অংশ ভাবছে। এটাও হতে পারে যে টাইপের নামের বানান ভুল।', 'A declaration on the line before (like <code>int a, b</code>) ended without ;, so the compiler thinks the next line is part of it. It can also mean a misspelled type name.'),
    f: L('আগের লাইনের শেষে ; দিন: ', 'Add ; at the end of the previous line: ') + code1('int a, b;') }) ],
  [/expected ['"]?\)['"]? before/, () => ({ t: L('বন্ধনী ) বন্ধ হয়নি', 'A bracket ) is not closed'),
    w: L('যতগুলো ( খুলেছেন ততগুলো ) বন্ধ করতে হবে। printf-এর ভেতরে কমা বা উদ্ধৃতিচিহ্ন (") ভুল হলেও এটা আসে।', 'Every ( you open must be closed with ). A wrong comma or quote (") inside printf can also cause this.'),
    f: L('লাইনটির বন্ধনী গুনে দেখুন, আর স্ট্রিংয়ের " ঠিকমতো বন্ধ হয়েছে কি না।', 'Count the brackets on that line, and check that every string\'s " is closed.') }) ],
  [/expected declaration or statement at end of input/, () => ({ t: L('কোনো { বন্ধ হয়নি', 'A { was never closed'),
    w: L('ফাইল শেষ হয়ে গেছে কিন্তু কোনো একটা <b>{</b> এর জোড়া <b>}</b> পাওয়া যায়নি (main, if, for, while বা ফাংশনের)।', 'The file ended but some <b>{</b> (of main, an if, a for, a while or a function) has no matching <b>}</b>.'),
    f: L('প্রতিটি { এর জন্য একটি } আছে কি না মিলিয়ে দেখুন। ✨ সাজাও (Format) চাপলে ইন্ডেন্টেশন দেখে সহজে ধরা যায়।', 'Match every { with a }. Pressing ✨ Format fixes the indentation, which makes it easy to spot.') }) ],
  [/'(\w+)' undeclared/, m => ({ t: L('ঘোষণা না করা নাম: ', 'Undeclared name: ') + code1(m[1]),
    w: L('আপনি <b>' + esc(m[1]) + '</b> ব্যবহার করেছেন, কিন্তু কম্পাইলার এই নামের কোনো ভেরিয়েবল চেনে না। কারণ হতে পারে: (১) ঘোষণা করতে ভুলে গেছেন, (২) বানান ভুল (সি-তে বড়-ছোট হাতের অক্ষর আলাদা: Sum ≠ sum), (৩) ভেরিয়েবলটি অন্য ব্লক বা ফাংশনের ভেতরে ঘোষিত, তাই এখান থেকে দেখা যায় না।',
      'You used <b>' + esc(m[1]) + '</b>, but the compiler knows no variable with that name. Possible reasons: (1) you forgot to declare it, (2) a spelling mistake (C is case-sensitive: Sum ≠ sum), (3) it was declared inside another block or function, so it is not visible here.'),
    f: L('ব্যবহারের আগে ঘোষণা করুন, যেমন ', 'Declare it before use, e.g. ') + code1('int ' + m[1] + ' = 0;') + L(', বা বানান মিলিয়ে দেখুন।', ', or check the spelling.') }) ],
  [/implicit declaration of function '(\w+)'/, m => { const h = headerFor(m[1]); return { t: L('অচেনা ফাংশন: ', 'Unknown function: ') + code1(m[1] + '()'),
    w: h ? L('<b>' + m[1] + '</b> ফাংশনটি <b>&lt;' + h + '&gt;</b> হেডারে ঘোষিত, কিন্তু সেটা #include করা হয়নি।', '<b>' + m[1] + '</b> is declared in the <b>&lt;' + h + '&gt;</b> header, but you did not #include it.')
      : L('এই নামের কোনো ফাংশন আগে ঘোষণা করা হয়নি। হয় বানান ভুল (যেমন printf-এর জায়গায় print), নয়তো ফাংশনটি main-এর <b>পরে</b> লেখা কিন্তু ওপরে প্রোটোটাইপ নেই।', 'No function with this name was declared before this point. Either it is misspelled (e.g. print instead of printf), or the function is written <b>after</b> main without a prototype above.'),
    f: h ? L('ফাইলের একদম ওপরে লিখুন: ', 'Add at the very top of the file: ') + code1('#include <' + h + '>') : L('বানান ঠিক করুন, বা main-এর আগে প্রোটোটাইপ দিন, যেমন ', 'Fix the spelling, or add a prototype before main, e.g. ') + code1('int ' + m[1] + '(int x);') }; } ],
  [/incompatible implicit declaration of built-in function '(\w+)'/, m => { const h = headerFor(m[1]) || 'stdio.h'; return { t: L('হেডার ফাইল include করা হয়নি', 'A header file is not included'),
    w: L('<b>' + m[1] + '</b> ব্যবহার করতে <b>&lt;' + h + '&gt;</b> লাগে।', '<b>' + m[1] + '</b> needs <b>&lt;' + h + '&gt;</b>.'), f: code1('#include <' + h + '>') }; } ],
  [/format '(%l?f)' expects argument of type '(float|double) \*', but argument \d+ has type '(float|double) \*'/, m => ({ t: L('scanf-এ float/double এর ভুল ফরম্যাট', 'Wrong float/double format in scanf'),
    w: L('scanf-এ <b>float</b> পড়তে %f, আর <b>double</b> পড়তে <b>%lf</b> লাগে। ভুল দিলে মানটা উল্টোপাল্টা আসে।', 'In scanf, use %f to read a <b>float</b> and <b>%lf</b> to read a <b>double</b>. With the wrong one the value comes out garbage.'),
    f: m[3] === 'double' ? code1('scanf("%lf", &x);') : code1('scanf("%f", &x);') }) ],
  [/format '(%[^']*)' expects argument of type '(\w+(?: \w+)*) \*', but argument (\d+) has type '([^'*]+)'/, (m, x) => !/scanf/.test(x.src) ? null : ({ t: L('scanf-এ & (অ্যাড্রেস) চিহ্ন নেই', 'The & (address) sign is missing in scanf'),
    w: L('scanf-কে মানটা <b>কোথায় রাখতে হবে</b> সেই ঠিকানা দিতে হয়। ' + esc(m[1]) + ' এর জন্য ' + esc(m[2]) + ' ভেরিয়েবলের ঠিকানা (' + esc(m[2]) + ' *) চাই, কিন্তু দেওয়া হয়েছে মানটাই (' + esc(m[4]) + ')। চালালে প্রোগ্রাম সাধারণত ক্র্যাশ (Segmentation fault) করে।', 'scanf needs the <b>address where to store</b> the value. For ' + esc(m[1]) + ' it wants the address of a ' + esc(m[2]) + ' variable (' + esc(m[2]) + ' *), but you passed the value itself (' + esc(m[4]) + '). When run, the program usually crashes (Segmentation fault).'),
    f: L('ভেরিয়েবলের আগে & দিন: ', 'Put & before the variable: ') + code1('scanf("' + m[1] + '", &x);') + L(' (শুধু char অ্যারে/স্ট্রিংয়ে %s এর বেলায় & লাগে না)', ' (only a char array with %s needs no &)') }) ],
  [/format '(%[^']*)' expects argument of type '([^']+)', but argument (\d+) has type '([^']+)'/, m => ({ t: L('printf/scanf-এর ফরম্যাট আর মানের টাইপ মেলেনি', 'The printf/scanf format does not match the value\'s type'),
    w: L(esc(m[1]) + ' দিয়ে ' + esc(m[2]) + ' টাইপ প্রিন্ট/পড়া হয়, কিন্তু দেওয়া হয়েছে ' + esc(m[4]) + '। ফলাফল হবে আজগুবি সংখ্যা। মনে রাখুন: int → %d, long long → %lld, double → %f (printf) / %lf (scanf), char → %c, স্ট্রিং → %s, size_t → %zu, পয়েন্টার → %p।',
      esc(m[1]) + ' prints/reads a ' + esc(m[2]) + ', but you gave a ' + esc(m[4]) + '. The result will be a nonsense number. Remember: int → %d, long long → %lld, double → %f (printf) / %lf (scanf), char → %c, string → %s, size_t → %zu, pointer → %p.'),
    f: L('ফরম্যাট স্পেসিফায়ার বা ভেরিয়েবলের টাইপ বদলে মিলিয়ে নিন।', 'Change either the format specifier or the variable\'s type so they match.') }) ],
  [/too (few|many) arguments for format/, m => ({ t: m[1] === 'few' ? L('ফরম্যাটে যত % আছে তত মান দেওয়া হয়নি', 'Fewer values than % specifiers in the format') : L('ফরম্যাটের % এর চেয়ে বেশি মান দেওয়া হয়েছে', 'More values than % specifiers in the format'),
    w: L('printf/scanf-এ প্রতিটি % স্পেসিফায়ারের জন্য ঠিক একটি মান (বা ঠিকানা) লাগে, একই ক্রমে।', 'printf/scanf needs exactly one value (or address) for each % specifier, in the same order.'),
    f: L('% গুলো আর কমার পরের মানগুলো গুনে মিলিয়ে নিন।', 'Count the % specifiers and the values after the commas, and make them match.') }) ],
  [/stray '\\?(\d+|#|@|`)' in program/, () => ({ t: L('কোডে অদ্ভুত অক্ষর', 'A strange character in the code'),
    w: L('কোডে এমন অক্ষর আছে যা সি চেনে না। সবচেয়ে সাধারণ কারণ: Word/PDF/ওয়েবসাইট থেকে কপি করা বাঁকা উদ্ধৃতিচিহ্ন (“ ” ‘ ’) বা বাংলা/ইউনিকোড চিহ্ন কোডের বাইরে।', 'The code has a character C does not understand. The most common cause: curly quotes (“ ” ‘ ’) copied from Word, a PDF or a website, or a Unicode/Bangla symbol outside a string.'),
    f: L('বাঁকা উদ্ধৃতিচিহ্ন মুছে কিবোর্ডের সোজা " আর \' টাইপ করুন।', 'Delete the curly quotes and type straight " and \' from the keyboard.') }) ],
  [/missing terminating (["']) character/, m => ({ t: L('স্ট্রিং/ক্যারেক্টার বন্ধ হয়নি', 'A string/character is not closed'),
    w: L('একটা ' + esc(m[1]) + ' খোলা হয়েছে কিন্তু একই লাইনে বন্ধ হয়নি। স্ট্রিং সাধারণত এক লাইনেই শেষ হতে হয়।', 'A ' + esc(m[1]) + ' was opened but not closed on the same line. A string must normally end on the same line.'),
    f: L('শেষে ' + esc(m[1]) + ' দিন। স্ট্রিংয়ের ভেতরে " লিখতে চাইলে \\" লিখুন।', 'Add the closing ' + esc(m[1]) + '. To put a " inside a string, write \\".') }) ],
  [/assignment to expression with array type/, () => ({ t: L('অ্যারে/স্ট্রিংয়ে = দিয়ে মান বসানো যায় না', 'You cannot assign to an array/string with ='),
    w: L('সি-তে অ্যারে (স্ট্রিংও একটা char অ্যারে) একবারে = দিয়ে বদলানো যায় না। <code>name = "Rahim";</code> ভুল।', 'In C an array (a string is a char array too) cannot be replaced with = in one go. <code>name = "Rahim";</code> is wrong.'),
    f: L('স্ট্রিং কপি করতে ', 'To copy a string use ') + code1('strcpy(name, "Rahim");') + L(' (#include &lt;string.h&gt;), অথবা ঘোষণার সময়েই ', ' (#include &lt;string.h&gt;), or initialize it when declaring: ') + code1('char name[20] = "Rahim";') }) ],
  [/lvalue required as (left operand of assignment|increment operand|decrement operand|unary '&' operand)/, m => ({ t: L('= এর বাঁদিকে ভেরিয়েবল থাকতে হবে', 'The left side of = must be a variable'),
    w: /incr|decr/.test(m[1]) ? L('++ বা -- শুধু ভেরিয়েবলে চলে, যেমন x++। (x+1)++ বা 5++ চলে না।', '++ and -- only work on variables, like x++. (x+1)++ or 5++ do not.')
      : L('= মানে "ডানের মান বাঁয়ের ভেরিয়েবলে রাখো"। বাঁদিকে সংখ্যা বা হিসাব (যেমন <code>5 = x</code> বা <code>a + b = c</code>) থাকতে পারে না। তুলনা করতে চাইলে <b>==</b> লিখুন।', '= means "store the right value into the variable on the left". The left side cannot be a number or a calculation (like <code>5 = x</code> or <code>a + b = c</code>). If you meant to compare, write <b>==</b>.'),
    f: code1('c = a + b;') }) ],
  [/suggest parentheses around assignment used as truth value/, () => ({ t: L('if/while-এ = লিখেছেন, == নয়', 'You wrote = in an if/while, not =='),
    w: L('<code>if (x = 5)</code> তুলনা করে না: এটা x-এ 5 রেখে দেয়, আর শর্তটা সবসময় সত্য হয়! তুলনার জন্য দুটো সমান চিহ্ন লাগে।', '<code>if (x = 5)</code> does not compare: it stores 5 in x, and the condition is always true! Comparison needs two equals signs.'),
    f: code1('if (x == 5)') }) ],
  [/comparison with string literal results in unspecified behavior/, () => ({ t: L('স্ট্রিং == দিয়ে তুলনা করা যায় না', 'Strings cannot be compared with =='),
    w: L('== দুটো স্ট্রিংয়ের <b>ঠিকানা</b> তুলনা করে, লেখা নয়। তাই "yes" লিখলেও শর্ত মিথ্যা হতে পারে।', '== compares the two strings\' <b>addresses</b>, not their text. So even typing "yes" may give false.'),
    f: code1('if (strcmp(s, "yes") == 0)') + L(' (#include &lt;string.h&gt;)', ' (#include &lt;string.h&gt;)') }) ],
  [/comparison between pointer and integer/, () => ({ t: L('পয়েন্টার আর সংখ্যার তুলনা', 'Comparing a pointer with a number'),
    w: L('একদিকে ঠিকানা (পয়েন্টার/স্ট্রিং/অ্যারে), অন্যদিকে সংখ্যা বা char। প্রায়ই হয় যখন <code>s == \'a\'</code> লেখা হয় (s স্ট্রিং) বা <code>s[i] == "a"</code> (ডাবল কোট)।', 'One side is an address (pointer/string/array), the other a number or char. Typical: <code>s == \'a\'</code> (s is a string) or <code>s[i] == "a"</code> (double quotes).'),
    f: L('একটি অক্ষর তুলনায় সিঙ্গেল কোট: ', 'Compare one character with single quotes: ') + code1("s[i] == 'a'") }) ],
  [/'else' without a previous 'if'/, () => ({ t: L('else-এর আগে if নেই', 'else without a matching if'),
    w: L('সাধারণ কারণ: <code>if (x &gt; 0);</code> — if-এর পরে ; দিলে if সেখানেই শেষ। অথবা if-এর পরে একাধিক লাইন আছে কিন্তু { } দেওয়া হয়নি।', 'Usual cause: <code>if (x &gt; 0);</code> — a ; after the if ends it right there. Or the if has several lines but no { }.'),
    f: L('if (...) এর পরের ; মুছুন এবং একাধিক লাইনকে { } দিয়ে ঘিরুন।', 'Remove the ; after if (...) and wrap several lines in { }.') }) ],
  [/break statement not within loop or switch/, () => ({ t: L('লুপ/switch-এর বাইরে break', 'break outside a loop or switch'),
    w: L('break শুধু for, while, do-while বা switch-এর ভেতরে চলে। হয়তো লুপের { } ভুল জায়গায় বন্ধ হয়েছে।', 'break only works inside for, while, do-while or switch. Maybe the loop\'s { } closes in the wrong place.'), f: L('break-কে লুপের ভেতরে আনুন বা return ব্যবহার করুন।', 'Move break inside the loop, or use return.') }) ],
  [/continue statement not within a loop/, () => ({ t: L('লুপের বাইরে continue', 'continue outside a loop'), w: L('continue শুধু লুপের ভেতরে চলে (switch-এ নয়)।', 'continue only works inside a loop (not in a switch).'), f: L('লুপের { } ঠিক আছে কি না দেখুন।', 'Check the loop\'s { }.') }) ],
  [/case label not within a switch statement/, () => ({ t: L('switch-এর বাইরে case', 'case outside a switch'), w: L('case শুধু switch (...) { } এর ভেতরে লেখা যায়।', 'case can only appear inside switch (...) { }.'), f: L('switch-এর { } দেখুন।', 'Check the switch\'s { }.') }) ],
  [/duplicate case value/, () => ({ t: L('একই case দুবার', 'The same case twice'), w: L('একটি switch-এ প্রতিটি case-এর মান আলাদা হতে হয়।', 'Every case value in one switch must be different.'), f: L('একটি case মুছুন বা মান বদলান।', 'Remove one case or change its value.') }) ],
  [/switch quantity not an integer/, () => ({ t: L('switch শুধু পূর্ণসংখ্যায় চলে', 'switch only works with integers'),
    w: L('switch-এ int, char, enum চলে; double বা স্ট্রিং চলে না।', 'switch works with int, char and enum; not double or strings.'), f: L('স্ট্রিংয়ের জন্য if-else আর strcmp ব্যবহার করুন।', 'For strings, use if-else with strcmp.') }) ],
  [/expected ':' before ';'|expected ':' before/, () => ({ t: L('case-এর পরে : (কোলন) লাগে', 'case needs a : (colon)'), w: L('<code>case 1;</code> নয়, <code>case 1:</code>', 'Not <code>case 1;</code> but <code>case 1:</code>'), f: code1('case 1:') }) ],
  [/redefinition of '(\w+)'|redeclaration of '(\w+)'|conflicting types for '(\w+)'.*\n?.*previous declaration/, m => ({ t: L('একই নাম দুবার ঘোষণা: ', 'Declared twice: ') + code1(m[1] || m[2] || m[3]),
    w: L('একই স্কোপে একটি নাম একবারই ঘোষণা করা যায়। আবার ব্যবহার করতে টাইপ ছাড়া লিখুন (<code>x = 5;</code>, <code>int x = 5;</code> নয়)।', 'A name can be declared only once in the same scope. To use it again, write it without the type (<code>x = 5;</code>, not <code>int x = 5;</code>).'),
    f: L('দ্বিতীয় ঘোষণা থেকে টাইপটি মুছুন বা অন্য নাম দিন।', 'Remove the type from the second declaration, or use another name.') }) ],
  [/conflicting types for '(\w+)'/, m => ({ t: L('ফাংশনের দুই রকম ঘোষণা: ', 'Two different declarations of: ') + code1(m[1]),
    w: L('প্রোটোটাইপ আর আসল ফাংশনের রিটার্ন টাইপ বা প্যারামিটার মেলেনি, অথবা ফাংশনটি ঘোষণার আগেই ব্যবহার হয়েছে (তখন কম্পাইলার ধরে নেয় এটা int ফেরত দেয়)।', 'The prototype and the real function differ in return type or parameters, or the function was used before being declared (then the compiler assumes it returns int).'),
    f: L('main-এর আগে ঠিক একই রকম প্রোটোটাইপ দিন।', 'Put an identical prototype before main.') }) ],
  [/too (few|many) arguments to function '(\w+)'/, m => ({ t: L('ফাংশনে ভুল সংখ্যক মান: ', 'Wrong number of arguments to ') + code1(m[2]),
    w: L('ফাংশনটি যতগুলো প্যারামিটার নেয়, ডাকার সময় ঠিক ততগুলো মান দিতে হয়।', 'When calling a function, you must pass exactly as many values as it has parameters.'), f: L('ফাংশনের সংজ্ঞা দেখে মানের সংখ্যা মেলান।', 'Look at the function\'s definition and match the count.') }) ],
  [/undefined reference to `?'?(main|__user_main)'?/, () => ({ t: L('main ফাংশন নেই', 'There is no main function'),
    w: L('প্রতিটি সি প্রোগ্রাম <b>main</b> থেকে শুরু হয়। হয়তো বানান ভুল (Main, mian) বা main লেখাই হয়নি।', 'Every C program starts at <b>main</b>. Maybe it is misspelled (Main, mian) or missing.'), f: code1('int main(void) { … return 0; }') }) ],
  [/undefined reference to `?'?(\w+)'?/, m => ({ t: L('ফাংশন পাওয়া যায়নি (লিংকার): ', 'Function not found (linker): ') + code1(m[1]),
    w: L('ফাংশনটির প্রোটোটাইপ আছে বা ব্যবহার হয়েছে, কিন্তু আসল সংজ্ঞা (বডি) কোথাও নেই। প্রায়ই বানান ভুল (printf → Printf)।', 'The function is used or has a prototype, but its real definition (body) is nowhere. Often a spelling mistake (printf → Printf).'),
    f: L('বানান মিলিয়ে দেখুন, বা ফাংশনটির বডি লিখুন।', 'Check the spelling, or write the function\'s body.') }) ],
  [/control reaches end of non-void function/, () => ({ t: L('ফাংশনের শেষে return নেই', 'No return at the end of the function'),
    w: L('ফাংশনটি একটা মান ফেরত দেওয়ার কথা (int/double…), কিন্তু কোনো কোনো পথে return ছাড়াই শেষ হয়ে যায়। তখন যে মান ফেরত আসে তা আবর্জনা।', 'The function promises to return a value (int/double…), but some path ends without a return. The value returned then is garbage.'),
    f: L('প্রতিটি পথে (if-এর else সহ) return দিন।', 'Add a return on every path (including the else of an if).') }) ],
  [/'(\w+)' is used uninitialized|'(\w+)' may be used uninitialized/, m => ({ t: L('মান না দিয়েই ব্যবহার: ', 'Used before it has a value: ') + code1(m[1] || m[2]),
    w: L('লোকাল ভেরিয়েবল নিজে থেকে 0 হয় না; তাতে আগের আবর্জনা মান থাকে। <code>int sum;</code> তারপর <code>sum += x;</code> করলে ফল ভুল হবে।', 'A local variable does not start at 0; it holds leftover garbage. <code>int sum;</code> then <code>sum += x;</code> gives a wrong result.'),
    f: code1('int ' + (m[1] || m[2]) + ' = 0;') }) ],
  [/unused variable '(\w+)'/, m => ({ t: L('অব্যবহৃত ভেরিয়েবল: ', 'Unused variable: ') + code1(m[1]), w: L('ঘোষণা করেছেন কিন্তু কোথাও ব্যবহার করেননি। ক্ষতি নেই, তবে হয়তো অন্য নাম ভুল করে লিখেছেন?', 'Declared but never used. Harmless, but did you maybe type a different name by mistake?'), f: L('দরকার না হলে মুছে ফেলুন।', 'Remove it if you do not need it.'), soft: 1 }) ],
  [/array subscript (-?\d+) is (above|below) array bounds/, m => ({ t: L('অ্যারের সীমার বাইরে: ইনডেক্স ', 'Outside the array: index ') + esc(m[1]),
    w: L('n ঘরের অ্যারের বৈধ ইনডেক্স 0 থেকে n-1। a[n] লিখলে অন্য কারো মেমরিতে লেখা হয়, ফলে উল্টোপাল্টা ফল বা ক্র্যাশ।', 'An array of n elements has valid indexes 0 to n-1. Writing a[n] touches someone else\'s memory: wrong results or a crash.'),
    f: L('লুপে i &lt;= n নয়, i &lt; n লিখুন।', 'In loops write i &lt; n, not i &lt;= n.') }) ],
  [/division by zero/, () => ({ t: L('শূন্য দিয়ে ভাগ', 'Division by zero'), w: L('পূর্ণসংখ্যাকে 0 দিয়ে ভাগ (বা % 0) করলে প্রোগ্রাম ক্র্যাশ করে (Floating point exception)।', 'Dividing an integer by 0 (or % 0) crashes the program (Floating point exception).'), f: L('ভাগের আগে if (b != 0) দিয়ে যাচাই করুন।', 'Check with if (b != 0) before dividing.') }) ],
  [/(makes (pointer from integer|integer from pointer)) without a cast/, m => ({ t: L('পয়েন্টার আর সংখ্যা মিশে গেছে', 'A pointer and a number got mixed up'),
    w: L('যেখানে ঠিকানা (পয়েন্টার) লাগে সেখানে সংখ্যা দেওয়া হয়েছে, বা উল্টোটা। সাধারণ উদাহরণ: <code>char c = "a";</code> (ডাবল কোট মানে স্ট্রিং/ঠিকানা), <code>int x = "5";</code>, বা ফাংশনে &amp; ভুল জায়গায়।', 'An address (pointer) was given where a number is needed, or the reverse. Typical: <code>char c = "a";</code> (double quotes make a string/address), <code>int x = "5";</code>, or a misplaced &amp;.'),
    f: L('এক অক্ষর হলে সিঙ্গেল কোট দিন: ', 'For one character use single quotes: ') + code1("char c = 'a';") }) ],
  [/subscripted value is neither array nor pointer/, () => ({ t: L('অ্যারে নয় এমন কিছুতে [ ]', '[ ] on something that is not an array'), w: L('[i] শুধু অ্যারে বা পয়েন্টারে চলে। হয়তো ভেরিয়েবলটি সাধারণ int হিসেবে ঘোষিত।', '[i] only works on arrays and pointers. Maybe the variable was declared as a plain int.'), f: code1('int a[10];') }) ],
  [/'(\w+)' is a pointer; did you mean to use '->'\?/, m => ({ t: L('পয়েন্টারে . নয়, -> লাগে', 'Use ->, not ., with a pointer'),
    w: L(esc(m[1]) + ' একটি স্ট্রাকচারের <b>পয়েন্টার</b>। পয়েন্টার দিয়ে মেম্বার ধরতে -> লাগে (মানে (*p).x)।', esc(m[1]) + ' is a <b>pointer</b> to a structure. To reach a member through a pointer use -> (it means (*p).x).'), f: code1(m[1] + '->name') }) ],
  [/request for member '(\w+)' in something not a structure or union/, m => ({ t: L('স্ট্রাকচার নয় এমন কিছুর মেম্বার', 'A member of something that is not a structure'),
    w: L('. দিয়ে মেম্বার শুধু struct/union ভেরিয়েবলে ধরা যায়। ভেরিয়েবলটি struct কি না, নাকি struct-এর অ্যারে (তখন s[i].' + esc(m[1]) + ') দেখুন।', '. works only on a struct/union variable. Check whether it is a struct, or an array of structs (then s[i].' + esc(m[1]) + ').'), f: code1('s[i].' + m[1]) }) ],
  [/invalid type argument of unary '\*'/, () => ({ t: L('পয়েন্টার নয় এমন কিছুতে *', '* on something that is not a pointer'), w: L('*p মানে "p যে ঠিকানায় আছে সেখানের মান"। p যদি পয়েন্টার না হয় তবে * চলে না।', '*p means "the value at the address in p". If p is not a pointer, * does not apply.'), f: code1('int *p = &x;  printf("%d", *p);') }) ],
  [/unknown type name '(\w+)'/, m => ({ t: L('অচেনা টাইপ: ', 'Unknown type: ') + code1(m[1]),
    w: /^(bool)$/.test(m[1]) ? L('bool ব্যবহার করতে &lt;stdbool.h&gt; লাগে।', 'bool needs &lt;stdbool.h&gt;.') : /^(string|String)$/.test(m[1]) ? L('সি-তে string টাইপ নেই; স্ট্রিং হলো char অ্যারে।', 'C has no string type; a string is a char array.') : L('struct ঘোষণা করলে টাইপের নাম <code>struct ' + esc(m[1]) + '</code>। শুধু ' + esc(m[1]) + ' লিখতে চাইলে typedef লাগবে। নয়তো বানান ভুল।', 'After declaring a struct its type name is <code>struct ' + esc(m[1]) + '</code>. To write just ' + esc(m[1]) + ' you need a typedef. Otherwise, a spelling mistake.'),
    f: /^(bool)$/.test(m[1]) ? code1('#include <stdbool.h>') : /^(string|String)$/.test(m[1]) ? code1('char name[50];') : code1('typedef struct { … } ' + m[1] + ';') }) ],
  [/storage size of '(\w+)' isn't known/, m => ({ t: L('অসম্পূর্ণ struct', 'Incomplete struct'), w: L('struct-এর সংজ্ঞা (মেম্বারসহ) ব্যবহারের আগে দিতে হবে, আর নাম মিলতে হবে।', 'The struct\'s full definition (with members) must come before it is used, and the names must match.'), f: L('struct-এর সংজ্ঞা main-এর ওপরে লিখুন।', 'Write the struct definition above main.') }) ],
  [/fatal error: (\w+\.h): No such file or directory/, m => ({ t: L('হেডার ফাইল পাওয়া যায়নি: ', 'Header not found: ') + code1(m[1]),
    w: /conio|dos|graphics|windows/.test(m[1]) ? L(esc(m[1]) + ' পুরনো Turbo C বা উইন্ডোজের নিজস্ব হেডার; আধুনিক gcc/লিনাক্সে নেই। getch(), clrscr() এর দরকার নেই।', esc(m[1]) + ' is an old Turbo C or Windows-only header; modern gcc/Linux does not have it. You do not need getch() or clrscr().') : L('নামের বানান দেখুন (যেমন stdio.h, string.h, math.h)।', 'Check the spelling (e.g. stdio.h, string.h, math.h).'),
    f: /conio/.test(m[1]) ? L('#include &lt;conio.h&gt; লাইন, getch() আর clrscr() মুছে দিন।', 'Remove the #include &lt;conio.h&gt; line, getch() and clrscr().') : code1('#include <stdio.h>') }) ],
  [/expected identifier or '\(' before/, () => ({ t: L('ফাংশনের বাইরে কোড', 'Code outside a function'),
    w: L('ফাংশনের বাইরে শুধু ঘোষণা (#include, ভেরিয়েবল, ফাংশন) থাকতে পারে। সাধারণ কারণ: <code>int main(void);</code> এর পরে ; দেওয়া, অথবা } বেশি দেওয়া হয়ে main আগেই বন্ধ হয়ে গেছে।', 'Outside functions only declarations (#include, variables, functions) are allowed. Typical: a ; after <code>int main(void);</code>, or an extra } that closed main too early.'),
    f: L('ফাংশন হেডারের পরের ; মুছুন, { } মিলিয়ে দেখুন।', 'Remove the ; after the function header and match the { }.') }) ],
  [/multi-character character constant|character constant too long/, () => ({ t: L('সিঙ্গেল কোটে একাধিক অক্ষর', 'Several characters inside single quotes'),
    w: L("সিঙ্গেল কোট (' ') শুধু একটা অক্ষরের জন্য: 'a'। একাধিক অক্ষর (স্ট্রিং) হলে ডাবল কোট: \"abc\"।", "Single quotes (' ') are for exactly one character: 'a'. Several characters (a string) need double quotes: \"abc\"."), f: code1('printf("Hello");') }) ],
  [/invalid operands to binary % \(have '([^']+)' and '([^']+)'\)/, m => ({ t: L('% (ভাগশেষ) শুধু পূর্ণসংখ্যায়', '% (remainder) only works on integers'),
    w: L('% দিয়ে double/float-এর ভাগশেষ নেওয়া যায় না।', '% cannot take the remainder of a double/float.'), f: L('int ব্যবহার করুন, অথবা ', 'Use int, or ') + code1('fmod(a, b)') + ' (math.h)' }) ],
  [/invalid operands to binary (\S+)/, m => ({ t: L('এই দুই টাইপে ', 'Cannot use ') + esc(m[1]) + L(' চলে না', ' on these two types'), w: L('যেমন দুটো স্ট্রিং + দিয়ে জোড়া যায় না (strcat লাগে), বা struct যোগ করা যায় না।', 'For example, two strings cannot be joined with + (use strcat), and structs cannot be added.'), f: L('মেম্বার আলাদা করে ব্যবহার করুন বা লাইব্রেরি ফাংশন নিন।', 'Work member by member, or use a library function.') }) ],
  [/statement with no effect/, () => ({ t: L('কাজহীন স্টেটমেন্ট', 'A statement that does nothing'), w: L('যেমন <code>x == 5;</code> (তুলনা করে ফেলে দেয়) যেখানে বোঝাতে চেয়েছেন <code>x = 5;</code>, বা <code>i + 1;</code> যেখানে চেয়েছেন <code>i++;</code>।', 'Like <code>x == 5;</code> (compares and throws away the result) when you meant <code>x = 5;</code>, or <code>i + 1;</code> when you meant <code>i++;</code>.'), f: code1('x = 5;') }) ],
  [/operation on '(\w+)' may be undefined/, m => ({ t: L('একই লাইনে একটি ভেরিয়েবল দুবার বদলানো', 'Changing one variable twice in one expression'), w: L('<code>i = i++;</code> বা <code>a[i] = i++;</code> এর ফল সি-তে নির্দিষ্ট নয় (undefined behavior): কম্পাইলার যা খুশি করতে পারে।', '<code>i = i++;</code> or <code>a[i] = i++;</code> has no defined result in C (undefined behavior): the compiler may do anything.'), f: L('আলাদা লাইনে লিখুন: ', 'Split it: ') + code1('a[i] = i; i++;') }) ],
  [/suggest braces around empty body in an? '(if|else|for|while)' statement|this '(if|for|while|else)' clause does not guard/, m => ({ t: L('if/লুপের পরে ভুল ; বা { } নেই', 'A stray ; or missing { } after if/loop'),
    w: L('<code>if (x &gt; 0);</code> বা <code>for (...);</code> — শেষের ; মানে "কিছুই করো না"। নিচের লাইনটা শর্ত বা লুপের অংশ নয়! আর { } ছাড়া if/for শুধু ঠিক পরের একটা স্টেটমেন্টকেই নিয়ন্ত্রণ করে।', '<code>if (x &gt; 0);</code> or <code>for (...);</code> — the ; means "do nothing". The next line is NOT part of the condition or loop! And without { } an if/for controls only the single next statement.'),
    f: L('; মুছে { } দিন: ', 'Remove the ; and add { }: ') + code1('for (i = 0; i < n; i++) { … }') }) ],
  [/return type of 'main' is not 'int'/, () => ({ t: L('void main নয়, int main', 'int main, not void main'), w: L('মানসম্মত সি-তে main অবশ্যই int ফেরত দেয় (0 = সফল)। কিছু পুরনো বইয়ে void main আছে, কিন্তু জাজে সমস্যা হতে পারে।', 'In standard C, main must return int (0 = success). Some old books use void main, but it can cause trouble on judges.'), f: code1('int main(void) { … return 0; }'), soft: 1 }) ],
  [/comparison of integer expressions of different signedness/, () => ({ t: L('signed আর unsigned তুলনা', 'Comparing signed and unsigned'), w: L('সাধারণত <code>i &lt; strlen(s)</code>: strlen ফেরত দেয় size_t (unsigned)। i ঋণাত্মক হলে ফল ভুল হবে।', 'Usually <code>i &lt; strlen(s)</code>: strlen returns size_t (unsigned). If i is negative the result is wrong.'), f: code1('int n = (int)strlen(s); for (int i = 0; i < n; i++)'), soft: 1 }) ],
  [/function returns address of local variable/, () => ({ t: L('লোকাল ভেরিয়েবলের ঠিকানা ফেরত', 'Returning the address of a local variable'), w: L('ফাংশন শেষ হলে তার লোকাল ভেরিয়েবল মুছে যায়; ঠিকানাটা তখন অচল (dangling pointer)।', 'When a function returns, its local variables disappear; that address is then invalid (a dangling pointer).'), f: L('static ব্যবহার করুন, malloc করুন, বা কলার থেকে বাফার নিন।', 'Use static, malloc, or take a buffer from the caller.') }) ],
  [/'sizeof' on array function parameter '(\w+)' will return size of/, m => ({ t: L('ফাংশনের ভেতরে অ্যারের sizeof ভুল', 'sizeof on an array parameter is wrong'), w: L('অ্যারে ফাংশনে গেলে পয়েন্টার হয়ে যায়, তাই sizeof(' + esc(m[1]) + ') আসে ৮ (পয়েন্টারের মাপ), অ্যারের নয়।', 'An array passed to a function becomes a pointer, so sizeof(' + esc(m[1]) + ') gives 8 (the pointer size), not the array size.'), f: L('অ্যারের দৈর্ঘ্য আলাদা প্যারামিটার n হিসেবে পাঠান।', 'Pass the length as a separate parameter n.') }) ],
  [/initializer-string for array of '?char'? is too long|excess elements in (char )?array initializer/, () => ({ t: L('অ্যারেতে জায়গার চেয়ে বেশি মান', 'More values than the array can hold'), w: L('অ্যারের মাপ ছোট। মনে রাখুন স্ট্রিংয়ের শেষে \\0 এর জন্য একটা বাড়তি ঘর লাগে: "Hello" এর জন্য char s[6]।', 'The array is too small. Remember a string needs one extra cell for the \\0 at the end: "Hello" needs char s[6].'), f: code1('char s[] = "Hello";') + L(' (মাপ নিজে থেকে হিসাব হবে)', ' (the size is computed for you)') }) ],
  [/'return' with a value, in function returning void|'return' with no value, in function returning non-void/, () => ({ t: L('return আর ফাংশনের টাইপ মেলেনি', 'return does not match the function\'s type'), w: L('void ফাংশন কোনো মান ফেরত দেয় না (শুধু <code>return;</code>), আর int/double ফাংশনকে মান ফেরত দিতেই হয়।', 'A void function returns no value (just <code>return;</code>), and an int/double function must return a value.'), f: L('ফাংশনের টাইপ বা return মিলিয়ে নিন।', 'Make the function type and the return agree.') }) ],
  [/macro "(\w+)" (requires|passed) (\d+) arguments/, m => ({ t: L('ম্যাক্রোতে ভুল সংখ্যক মান: ', 'Wrong number of macro arguments: ') + code1(m[1]), w: L('#define দিয়ে বানানো ম্যাক্রো যতগুলো প্যারামিটার নেয় ততগুলো দিতে হবে।', 'A #define macro must get exactly as many arguments as it has parameters.'), f: L('#define লাইনটি দেখুন।', 'Look at the #define line.') }) ],
  [/"(\w+)" redefined/, m => ({ t: L('ম্যাক্রো দুবার #define: ', 'Macro defined twice: ') + code1(m[1]), w: L('একই নামে দুবার #define করলে আগেরটা মুছে যায়।', 'Defining the same macro twice replaces the first.'), f: code1('#undef ' + m[1]), soft: 1 }) ],
  [/expected expression before/, () => ({ t: L('এখানে একটা মান/হিসাব থাকার কথা', 'A value/expression is expected here'),
    w: L('যেখানে সংখ্যা, ভেরিয়েবল বা হিসাব দরকার সেখানে কিছু নেই বা ভুল চিহ্ন আছে। যেমন <code>x = ;</code>, <code>if ()</code>, বা ঘোষণা যেখানে চলে না (case-এর ঠিক পরে <code>int x;</code>)।', 'A number, variable or calculation is needed but something is missing or a wrong symbol is there. E.g. <code>x = ;</code>, <code>if ()</code>, or a declaration where it is not allowed (right after a case label: <code>int x;</code>).'),
    f: L('লাইনটির চিহ্নগুলো দেখুন; case-এর ভেতরে ঘোষণা হলে { } দিন।', 'Check the symbols on that line; for a declaration inside a case, add { }.') }) ],
  [/expected '([^']+)' before/, m => ({ t: L('একটা ', 'A ') + code1(m[1]) + L(' চিহ্ন নেই', ' is missing'), w: L('কম্পাইলার এখানে ' + esc(m[1]) + ' আশা করেছিল। আশেপাশে বন্ধনী, কমা, সেমিকোলন মিলিয়ে দেখুন।', 'The compiler expected ' + esc(m[1]) + ' here. Check the brackets, commas and semicolons around it.'), f: L('লাইনটি (আর আগের লাইন) ভালো করে দেখুন।', 'Look closely at the line (and the line before).') }) ],
  [/implicit declaration of function 'gets'|'gets' is deprecated/, () => ({ t: L('gets() বাতিল', 'gets() is removed'), w: L('gets() স্ট্রিংয়ের মাপ দেখে না, তাই খুবই বিপজ্জনক; C11 থেকে বাদ।', 'gets() never checks the size, so it is very dangerous; it was removed in C11.'), f: code1('fgets(s, sizeof s, stdin);') }) ],
  [/format not a string literal and no format arguments/, () => ({ t: L('printf(s) ঝুঁকিপূর্ণ', 'printf(s) is risky'), w: L('s-এ % থাকলে printf উল্টোপাল্টা পড়বে।', 'If s contains %, printf will read garbage.'), f: code1('printf("%s", s);'), soft: 1 }) ],
  [/integer overflow in expression/, () => ({ t: L('int-এর সীমা ছাড়িয়ে গেছে (overflow)', 'int overflow'), w: L('int সর্বোচ্চ 2,147,483,647 রাখতে পারে। বড় গুণফলের জন্য long long লাগে।', 'An int holds at most 2,147,483,647. Big products need long long.'), f: code1('long long x = 100000LL * 100000;') }) ],
];

/* gcc আউটপুটকে আলাদা বার্তায় ভাগ: [{line, col, kind, msg}] */
function parseDiag(cmsg, maxLine) {
  const out = [];
  (cmsg || '').split('\n').forEach(l => {
    let m = l.match(/^main\.c:(\d+):(\d+): (fatal error|error|warning|note): (.*)$/);
    if (m) { if (maxLine && +m[1] > maxLine) return; out.push({ line: +m[1], col: +m[2], kind: m[3] === 'fatal error' ? 'error' : m[3], msg: m[4] }); return; }
    m = l.match(/(undefined reference to .*)$/);
    if (m) out.push({ line: 0, col: 0, kind: 'error', msg: m[1] });
  });
  return out;
}
function explainDiag(d, code) {
  const ctx = { src: d.line ? (String(code || '').split('\n')[d.line - 1] || '') : '' };
  for (const [re, fn] of RULES) { const m = d.msg.match(re); if (m) { const x = fn(m, ctx); if (x) return x; } }
  return null;
}

/* gcc যা ধরে না এমন সাধারণ ভুল (কোড পড়ে) */
function lint(code) {
  const s = strip(code), out = [];
  const add = (re, mk) => { let m; const r = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); while ((m = r.exec(s))) { const v = mk(m); if (v) out.push(Object.assign({ line: lineOf(s, m.index) }, v)); } };
  add(/\b(for|while)\s*\(([^()]|\([^()]*\))*\)\s*;/, m => {
    if (m[1] === 'while' && /\}\s*$/.test(s.slice(0, m.index))) return null;          // do { } while (…);
    return { t: L('লুপের পরে ভুল সেমিকোলন', 'A stray semicolon after the loop'), w: L('<code>' + m[1] + ' (…);</code> — শেষের ; নিজেই লুপের বডি (খালি)। নিচের { } একবারই চলবে, আর while হলে লুপ চিরকাল চলতে পারে।', '<code>' + m[1] + ' (…);</code> — the final ; is itself the (empty) loop body. The { } below runs only once, and a while may loop forever.'), f: L('বন্ধনীর পরের ; মুছে দিন।', 'Delete the ; after the bracket.') };
  });
  add(/\bfflush\s*\(\s*stdin\s*\)/, () => ({ t: 'fflush(stdin)', w: L('fflush শুধু আউটপুট স্ট্রিমের জন্য; stdin-এ এর ফল নির্দিষ্ট নয় (লিনাক্সে কিছুই করে না)।', 'fflush is only for output streams; on stdin its effect is undefined (on Linux it does nothing).'), f: L('বাকি লাইন ফেলতে: ', 'To skip the rest of the line: ') + code1("while (getchar() != '\\n');") + L(' বা scanf-এ " %c" (স্পেসসহ)।', ' or use " %c" (with a space) in scanf.'), soft: 1 }));
  add(/\bvoid\s+main\s*\(/, () => ({ t: L('void main নয়, int main', 'int main, not void main'), w: L('মানসম্মত সি-তে main অবশ্যই int ফেরত দেয়। জাজে void main ভুল এক্সিট কোড দিতে পারে।', 'In standard C main must return int. On a judge, void main may give a wrong exit code.'), f: code1('int main(void) { … return 0; }'), soft: 1 }));
  add(/\b(getch|clrscr|getche)\s*\(/, m => ({ t: code1(m[1] + '()'), w: L('এটা পুরনো Turbo C-এর conio.h ফাংশন; আধুনিক কম্পাইলারে নেই।', 'This is an old Turbo C conio.h function; modern compilers do not have it.'), f: L('লাইনটি মুছে দিন।', 'Delete the line.') }));
  add(/#define\s+\w+(\([^)]*\))?\s+[^\n]*;\s*$/m, () => ({ t: L('#define-এর শেষে ;', 'A ; at the end of #define'), w: L('#define হুবহু লেখা বসিয়ে দেয়, তাই শেষের ;-ও বসে যায়: <code>x = MAX * 2</code> হয়ে যায় <code>x = 100; * 2</code>।', '#define pastes the text exactly, including the final ;. So <code>x = MAX * 2</code> becomes <code>x = 100; * 2</code>.'), f: code1('#define MAX 100') }));
  add(/[\w)\]]\s*\^\s*\d/, () => ({ t: L('^ ঘাত (power) নয়', '^ is not "power"'), w: L('সি-তে ^ হলো XOR (বিট অপারেশন)। 2^3 = 1, 8 নয়!', 'In C ^ is XOR (a bit operation). 2^3 is 1, not 8!'), f: code1('x * x') + L(' বা ', ' or ') + code1('pow(x, 3)') + ' (math.h)', soft: 1 }));
  if (/\bscanf\s*\(\s*"[^"]*%[dfluics][^"]*"/.test(code) && /\b(fgets|getline)\s*\(/.test(s) && !/getchar\s*\(\s*\)|%\*c|%\*\[|\\n"\s*,|\[\^\\n\]\s*%\*c/.test(code)) {
    const i = s.search(/\bfgets\s*\(|\bgetline\s*\(/);
    out.push({ line: lineOf(s, i), t: L('scanf-এর পরে fgets: ফাঁকা লাইন পড়ে', 'fgets after scanf reads an empty line'),
      w: L('scanf("%d") সংখ্যাটা পড়ে কিন্তু লাইনের শেষের <code>\\n</code> রেখে দেয়। তারপর fgets সেই \\n-টাই পড়ে, অর্থাৎ একটা <b>ফাঁকা লাইন</b>, আর আসল লেখা এক লাইন পিছিয়ে যায়।', 'scanf("%d") reads the number but leaves the <code>\\n</code> at the end of the line. fgets then reads just that \\n, an <b>empty line</b>, and the real text shifts one line later.'),
      f: code1('scanf("%d", &n);\nint ch; while ((ch = getchar()) != \'\\n\' && ch != EOF) {}   /* ' + L('লাইনের বাকিটা ফেলে দিন', 'discard the rest of the line') + ' */\nfgets(line, sizeof line, stdin);') });
  }
  add(/while\s*\(\s*!\s*feof\s*\(/, () => ({ t: 'while (!feof(f))', w: L('feof শুধু পড়া <b>ব্যর্থ হওয়ার পরে</b> সত্য হয়, তাই শেষ লাইন দুবার প্রক্রিয়া হয়।', 'feof becomes true only <b>after</b> a read has failed, so the last item is processed twice.'), f: code1('while (fscanf(f, "%d", &x) == 1) { … }'), soft: 1 }));
  /* scanf-এর ফরম্যাট আসল স্ট্রিং থেকে দেখতে হবে */
  const sc = /\bscanf\s*\(\s*"((?:\\.|[^"\\])*)"/g; let m;
  while ((m = sc.exec(code))) {
    const f = m[1], ln = lineOf(code, m.index);
    if (/(\\n|\s)$/.test(f) && f.trim()) out.push({ line: ln, t: L('scanf ফরম্যাটের শেষে \\n বা স্পেস', 'A \\n or space at the end of a scanf format'), w: L('শেষের সাদা জায়গা scanf-কে বলে "পরের অক্ষর না আসা পর্যন্ত সব ফাঁকা গিলে ফেলো" — তাই হাতে চালালে প্রোগ্রাম এক লাইন বেশি অপেক্ষা করে।', 'Trailing whitespace tells scanf "swallow blanks until the next non-blank arrives" — so when typing by hand, the program waits for an extra line.'), f: code1('scanf("%d", &x);'), soft: 1 });
    if (/^%c/.test(f) && /scanf\s*\(\s*"[^"]*%[dfs]/.test(code.slice(0, m.index))) out.push({ line: ln, t: L('%d এর পরে %c একটা Enter পড়ে ফেলে', '%c after %d reads the leftover Enter'), w: L('আগের scanf সংখ্যাটা পড়ে কিন্তু Enter (\\n) রেখে দেয়; %c সেই \\n-কেই অক্ষর হিসেবে নেয়।', 'The previous scanf read the number but left the Enter (\\n); %c takes that \\n as the character.'), f: code1('scanf(" %c", &ch);') + L(' (% এর আগে একটা স্পেস)', ' (a space before %)') });
  }
  add(/\b\d+\s*\/\s*\d+\b(?!\s*\.)/, m => /\.\d|\d\./.test(m[0]) ? null : ({ t: L('পূর্ণসংখ্যার ভাগে দশমিক হারায়', 'Integer division drops the fraction'), w: L('দুটো int ভাগ করলে ফলও int: <code>1/2</code> = 0, <code>7/2</code> = 3। double ভেরিয়েবলে রাখলেও দশমিক আর ফেরে না।', 'Dividing two ints gives an int: <code>1/2</code> = 0, <code>7/2</code> = 3. Storing it in a double does not bring the fraction back.'), f: code1('1.0 / 2') + L(' বা ', ' or ') + code1('(double)a / b'), soft: 1 }));
  return out.filter(Boolean);
}

/* রানটাইম সংকেত → ব্যাখ্যা */
function sigText(sig) {
  return ({ SIGSEGV: L('ক্র্যাশ: Segmentation fault (ভুল মেমরিতে হাত)', 'Crash: Segmentation fault (bad memory access)'), SIGFPE: L('ক্র্যাশ: শূন্য দিয়ে ভাগ (Floating point exception)', 'Crash: division by zero (Floating point exception)'),
    SIGABRT: L('প্রোগ্রাম বাতিল (Aborted)', 'Program aborted'), SIGKILL: L('সময় শেষ: প্রোগ্রাম থামানো হয়েছে', 'Time limit: the program was stopped'), SIGXCPU: L('সময় শেষ (CPU সীমা)', 'Time limit (CPU)'), SIGALRM: L('সময় শেষ', 'Time limit'), SIGBUS: 'Bus error', SIGILL: 'Illegal instruction' })[sig] || sig;
}
function explainSignal(sig, code, stderr) {
  const s = strip(code);
  const likely = [];
  if (sig === 'SIGSEGV') {
    const sc = code.match(/scanf\s*\(\s*"[^"]*%[dfcl][^"]*"\s*,\s*([a-zA-Z_]\w*)\s*[,)]/);
    if (sc) likely.push(L('scanf-এ <code>' + esc(sc[1]) + '</code> এর আগে & নেই', 'scanf is missing the & before <code>' + esc(sc[1]) + '</code>'));
    if (/\bchar\s*\*\s*\w+\s*;/.test(s) && /scanf|strcpy|gets|fgets/.test(s)) likely.push(L('<code>char *s;</code> একটা ঠিকানাহীন পয়েন্টার; এতে কিছু লিখতে আগে <code>char s[100];</code> বা malloc লাগে', '<code>char *s;</code> points nowhere; to write into it you first need <code>char s[100];</code> or malloc'));
    if (/<=\s*\w+\s*;/.test(s) && /\[/.test(s)) likely.push(L('লুপে <code>i &lt;= n</code> থাকলে a[n] অ্যারের সীমার বাইরে (বৈধ: 0 … n-1)', 'A loop with <code>i &lt;= n</code> touches a[n], outside the array (valid: 0 … n-1)'));
    if (/\b(\w+)\s*\([^;{]*\)\s*\{[^]*\b\1\s*\(/.test(s)) likely.push(L('রিকারশনে বেস কেস নেই বা কখনো পৌঁছায় না, তাই স্ট্যাক ভরে গেছে (stack overflow)', 'A recursion has no base case or never reaches it, so the stack overflowed'));
    if (/\[\s*\d{7,}\s*\]/.test(s)) likely.push(L('লোকাল অ্যারে খুব বড় (স্ট্যাক ~৮ MB); main-এর বাইরে (global) বা static করুন', 'A local array is too big (the stack is ~8 MB); make it global (outside main) or static'));
    if (/NULL/.test(s)) likely.push(L('NULL পয়েন্টার ব্যবহার (fopen/malloc ব্যর্থ হলে NULL দেয়; আগে যাচাই করুন)', 'Using a NULL pointer (fopen/malloc return NULL on failure; check first)'));
    return { t: L('Segmentation fault: মেমরির ভুল জায়গায় হাত দেওয়া', 'Segmentation fault: touching memory you do not own'),
      w: L('প্রোগ্রাম এমন মেমরি পড়তে/লিখতে গেছে যা তার নয়। সাধারণ কারণ: (১) scanf-এ & ভুলে যাওয়া, (২) অ্যারের সীমার বাইরে ইনডেক্স, (৩) মান না দেওয়া বা NULL পয়েন্টার, (৪) অসীম রিকারশন, (৫) খুব বড় লোকাল অ্যারে।', 'The program read/wrote memory it does not own. Common causes: (1) a missing & in scanf, (2) an array index out of range, (3) an uninitialized or NULL pointer, (4) endless recursion, (5) a huge local array.'),
      f: likely.length ? L('আপনার কোডে সম্ভাব্য কারণ: ', 'Likely in your code: ') + '<ul>' + likely.map(x => '<li>' + x + '</li>').join('') + '</ul>' : L('printf দিয়ে কোথায় পর্যন্ত চলে দেখে নিন (প্রতিটি printf-এর শেষে \\n দিন)।', 'Add printf lines to see how far it gets (end each with \\n).') };
  }
  if (sig === 'SIGFPE') return { t: L('শূন্য দিয়ে ভাগ', 'Division by zero'), w: L('কোনো পূর্ণসংখ্যাকে 0 দিয়ে ভাগ বা % 0 করা হয়েছে। প্রায়ই ভাজক ইনপুট থেকে আসে, বা লুপ 0 থেকে শুরু হয় (i = 0; x % i)।', 'An integer was divided by 0 or taken % 0. Often the divisor comes from input, or a loop starts at 0 (i = 0; x % i).'), f: L('ভাগের আগে <code>if (b != 0)</code>; লুপ 1 থেকে শুরু করুন।', 'Check <code>if (b != 0)</code> first; start loops at 1.') };
  if (sig === 'SIGABRT') return { t: L('প্রোগ্রাম নিজেই বাতিল হয়েছে (abort)', 'The program aborted itself'), w: /stack smashing/.test(stderr || '') ? L('<b>stack smashing detected</b>: লোকাল অ্যারের সীমা ছাড়িয়ে লেখা হয়েছে (যেমন ছোট char অ্যারেতে বড় স্ট্রিং scanf/strcpy)।', '<b>stack smashing detected</b>: something wrote past the end of a local array (e.g. a long string into a small char array with scanf/strcpy).') : /free\(\)|double free/.test(stderr || '') ? L('একই মেমরি দুবার free, বা malloc না করা ঠিকানা free করা হয়েছে।', 'The same memory was freed twice, or a pointer that was not malloc\'d was freed.') : L('assert ব্যর্থ, বা লাইব্রেরি মেমরির গোলমাল ধরেছে।', 'An assert failed, or the library detected corrupted memory.'), f: L('অ্যারের মাপ বড় করুন, scanf-এ %19s এর মতো সীমা দিন, free একবারই করুন।', 'Make the array bigger, use limits like %19s in scanf, free only once.') };
  if (/SIGKILL|SIGXCPU|SIGALRM|TLE/.test(sig)) {
    if (/\b(while|for)\s*\(\s*scanf\s*\([^;]*\)\s*\)/.test(s)) likely.push(L('<code>while (scanf(...))</code>: ইনপুট শেষে scanf দেয় -1 (EOF), যা সত্য! লিখুন <code>while (scanf(...) == 1)</code>', '<code>while (scanf(...))</code>: at end of input scanf returns -1 (EOF), which is true! Write <code>while (scanf(...) == 1)</code>'));
    if (/for\s*\([^;]*;[^;]*<[^;]*;\s*\w+\s*--/.test(s)) likely.push(L('<code>for (…; i &lt; n; i--)</code>: i কমছে, তাই কখনো n ছোঁবে না', '<code>for (…; i &lt; n; i--)</code>: i goes down, so it never reaches n'));
    if (/while\s*\(\s*1\s*\)|for\s*\(\s*;\s*;\s*\)/.test(s) && !/\bbreak\b|\breturn\b/.test(s)) likely.push(L('অসীম লুপ <code>while (1)</code> থেকে বের হওয়ার break নেই', 'The infinite loop <code>while (1)</code> has no break'));
    return { t: L('সময় শেষ (Time Limit Exceeded)', 'Time Limit Exceeded'), w: L('প্রোগ্রাম নির্দিষ্ট সময়ে (~১ সেকেন্ড) শেষ হয়নি। সাধারণ কারণ: লুপের শর্ত কখনো মিথ্যা হয় না (i বাড়ানো ভুলে গেছেন), ইনপুট শেষেও পড়তে থাকা, বা অ্যালগরিদম খুব ধীর।', 'The program did not finish in time (~1 second). Common causes: a loop condition that never becomes false (forgot to change i), reading past the end of input, or an algorithm that is too slow.'),
      f: likely.length ? '<ul>' + likely.map(x => '<li>' + x + '</li>').join('') + '</ul>' : L('লুপের ভেরিয়েবল প্রতিবার বদলাচ্ছে কি না, আর শর্তটা কখনো মিথ্যা হবে কি না দেখুন।', 'Check that the loop variable changes every time and the condition eventually becomes false.') };
  }
  return null;
}

function card(x, kind) {
  return '<div class="mk ' + (kind || '') + (x.soft ? ' soft' : '') + '"><b>' + (x.line ? '<button type="button" class="pgJump" data-l="' + x.line + '" data-c="' + (x.col || 1) + '">' + L('লাইন ', 'line ') + bn(x.line) + '</button> ' : '') + x.t + '</b><p><span>' + L('কেন?', 'Why?') + '</span> ' + x.w + '</p><p><span>' + L('সমাধান', 'Fix') + '</span> ' + x.f + '</p></div>';
}
/* যেকোনো রানের ব্যাখ্যা (HTML বা '') */
function explainRun(r, code, stdin, opt = {}) {
  if (!r) return '';
  const cards = [], seen = new Set();
  const diags = parseDiag(r.cmsg, opt.maxLine);
  const errs = diags.filter(d => d.kind === 'error'), warns = diags.filter(d => d.kind === 'warning');
  for (const d of (r.compiled ? warns : errs.concat(warns))) {
    const x = explainDiag(d, code); if (!x) continue;
    const k = x.t + d.line; if (seen.has(x.t) && cards.length > 3) continue; if (seen.has(k)) continue; seen.add(k); seen.add(x.t);
    cards.push(card(Object.assign({ line: d.line, col: d.col }, x), d.kind === 'error' ? 'err' : 'warn'));
    if (cards.length >= 5) break;
  }
  if (!r.compiled && errs.length && !cards.some(c => c.includes('mk err'))) cards.unshift(card({ line: errs[0].line, col: errs[0].col, t: L('কম্পাইল এরর', 'Compile error'), w: esc(errs[0].msg), f: L('সাধারণত ভুলটা ওই লাইনে বা ঠিক আগের লাইনে। ; { } ( ) আর বানান মিলিয়ে দেখুন।', 'The mistake is usually on that line or the one just before. Check ; { } ( ) and spelling.') }, 'err'));
  if (r.compiled && r.signal) { const x = explainSignal(r.signal, code, r.stderr); if (x) cards.push(card(x, 'err')); }
  if (r.compiled && !r.signal && PG.needsInput(code) && !String(stdin || '').trim()) cards.push(card({ t: L('প্রোগ্রাম ইনপুট চায়, কিন্তু ইনপুট বক্স খালি', 'The program wants input, but the input box is empty'), w: L('scanf কিছু না পেয়ে খালি হাতে ফেরে, ভেরিয়েবলে আবর্জনা মান থেকে যায়।', 'scanf finds nothing and returns empty-handed, leaving garbage in the variables.'), f: L('"ইনপুট (stdin)" বক্সে মান লিখে আবার চালান।', 'Type values in the "Input (stdin)" box and run again.'), soft: 1 }, 'warn'));
  if (opt.lint !== false) for (const x of lint(code)) { if (cards.length >= 6) break; if (seen.has(x.t)) continue; seen.add(x.t); cards.push(card(x, x.soft ? 'warn' : 'err')); }
  if (!cards.length) return '';
  return '<div class="mks"><div class="mksH">🔍 ' + L('কোডির পরামর্শ: কী ভুল আর কীভাবে ঠিক করবেন', 'Cody\'s notes: what is wrong and how to fix it') + '</div>' + cards.join('') + '</div>';
}

/* ---------------- আউটপুট তুলনা ---------------- */
const toks = s => String(s || '').split(/\s+/).filter(Boolean);
const isNum = t => /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(t);
function same(got, exp, tol) {
  const a = toks(got), b = toks(exp);
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    if (tol && isNum(a[i]) && isNum(b[i]) && Math.abs(+a[i] - +b[i]) <= tol * Math.max(1, Math.abs(+b[i]))) continue;
    return false;
  }
  return true;
}
/* ভুল উত্তর (WA) হলে কারণ আন্দাজ */
function whyWrong(got, exp, inp, code, prob) {
  const a = toks(got), b = toks(exp), hints = [];
  const H = (t, w, f) => hints.push({ t, w, f });
  if (!a.length) H(L('কোনো আউটপুট নেই', 'No output at all'), L('প্রোগ্রাম কিছুই প্রিন্ট করেনি। printf ভুলে গেছেন, শর্ত কখনো সত্য হয়নি, বা printf-এর আগেই return?', 'The program printed nothing. Forgot printf, a condition never true, or a return before the printf?'), L('ইনপুট বক্সে এই টেস্টের ইনপুট দিয়ে নিজে চালিয়ে দেখুন।', 'Run it yourself with this test\'s input in the input box.'));
  const extraWords = a.filter(t => /^[A-Za-z\u0980-\u09FF].*[:?]$|^(Enter|enter|Input|input|Please|please|Give|give|Type|type|The|the|Result|result|Answer|answer|Sum|sum|Output|output)$/.test(t) && !b.includes(t));
  if (extraWords.length && a.length > b.length) H(L('অতিরিক্ত লেখা প্রিন্ট হচ্ছে', 'Extra text is being printed'), L('জাজ শুধু নির্দিষ্ট আউটপুট আশা করে। "Enter a number:" বা "Result =" জাতীয় লেখা (' + esc(extraWords.slice(0, 3).join(' ')) + ') থাকলে উত্তর মেলে না।', 'The judge expects exactly the required output. Prompts like "Enter a number:" or labels like "Result =" (' + esc(extraWords.slice(0, 3).join(' ')) + ') make it not match.'), L('প্রশ্নের "আউটপুট" অংশে যা বলা আছে শুধু তা-ই প্রিন্ট করুন।', 'Print only what the "Output" section asks for.'));
  if (a.length === b.length && a.length) {
    let dec = 0, trunc = 0, ovf = 0, cas = 0, num = 0, diff = 0;
    for (let i = 0; i < a.length; i++) {
      if (a[i] === b[i]) continue; diff++;
      if (a[i].toLowerCase() === b[i].toLowerCase()) cas++;
      if (isNum(a[i]) && isNum(b[i])) {
        num++;
        const x = +a[i], y = +b[i], dA = (a[i].split('.')[1] || '').length, dB = (b[i].split('.')[1] || '').length;
        if (Math.abs(x - y) < 0.5 * Math.pow(10, -Math.min(dA, dB)) + 1e-9 && dA !== dB) dec++;
        else if (dB > 0 && Math.trunc(y) === x) trunc++;
        else if (Math.abs(y) > 2147483647 || (x < 0 && y > 0 && Math.abs(x) > 1e5)) ovf++;
      }
    }
    if (dec) H(L('দশমিকের ঘর মেলেনি', 'The number of decimal places differs'), L('মানটা ঠিক, কিন্তু দশমিকের পরে অঙ্ক সংখ্যা আলাদা। %f সবসময় ৬ ঘর দেখায় (3.500000)।', 'The value is right, but the digits after the point differ. %f always shows 6 places (3.500000).'), L('প্রয়োজনমতো ', 'Use the required precision, e.g. ') + code1('printf("%.2f\\n", x);'));
    if (trunc) H(L('দশমিক অংশ হারিয়ে গেছে', 'The fractional part was lost'), L('উত্তর ' + esc(b.find((t, i) => a[i] !== t) || '') + ' হওয়ার কথা, কিন্তু এসেছে পূর্ণ সংখ্যা। দুটো int ভাগ করলে দশমিক কেটে যায় (7/2 = 3)।', 'The answer should have a fraction, but you printed a whole number. Dividing two ints drops the fraction (7/2 = 3).'), code1('avg = (double)sum / n;'));
    if (ovf) H(L('সংখ্যা int-এ ধরছে না (overflow)', 'The number does not fit in an int (overflow)'), L('প্রত্যাশিত মান int-এর সীমা (২১৪ কোটির বেশি) ছাড়িয়ে যায়, তাই উল্টোপাল্টা/ঋণাত্মক সংখ্যা এসেছে।', 'The expected value is beyond the int limit (about 2.1 billion), so you got a garbage or negative number.'), code1('long long x;  scanf("%lld", &x);  printf("%lld\\n", x);'));
    if (cas && cas === diff) H(L('বড়-ছোট হাতের অক্ষর আলাদা', 'Upper/lower case differs'), L('জাজের কাছে "Yes" আর "YES" আলাদা।', 'To the judge "Yes" and "YES" are different.'), L('প্রশ্নে যেমন লেখা হুবহু তেমন প্রিন্ট করুন: ', 'Print exactly as written in the problem: ') + esc(b.find((t, i) => a[i] !== t) || ''));
    if (diff === 1 && num === 1 && !dec && !trunc && !ovf) {
      const i = a.findIndex((t, k) => t !== b[k]);
      if (Math.abs(+a[i] - +b[i]) === 1) H(L('ঠিক এক কম/বেশি (off-by-one)', 'Exactly one too many or too few (off-by-one)'), L('উত্তর ১ বেশি বা কম। লুপের সীমা (&lt; বনাম &lt;=), শুরুর মান (0 না 1) বা শর্ত (&gt; বনাম &gt;=) দেখুন।', 'The answer is off by 1. Check the loop limit (&lt; vs &lt;=), the start value (0 or 1), or the condition (&gt; vs &gt;=).'), L('একটা ছোট ইনপুট নিয়ে হাতে হিসাব করে মিলিয়ে দেখুন।', 'Work out a tiny input by hand and compare.'));
    }
  } else if (a.length && b.length) {
    if (a.length < b.length) H(L('আউটপুট কম এসেছে', 'Some output is missing'), L('প্রত্যাশিত ' + bn(b.length) + 'টি মান, আপনার ' + bn(a.length) + 'টি। লুপ আগেই থেমে যাচ্ছে (off-by-one), কোনো কেস প্রিন্ট বাদ পড়ছে, বা সব ইনপুট পড়া হয়নি।', 'Expected ' + b.length + ' values, you printed ' + a.length + '. A loop stops early (off-by-one), a case is not printed, or not all input was read.'), L('লুপের শর্ত আর প্রতিটি শাখায় printf আছে কি না দেখুন।', 'Check the loop condition and that every branch prints.'));
    else if (!extraWords.length) H(L('আউটপুট বেশি এসেছে', 'There is extra output'), L('প্রত্যাশিত ' + bn(b.length) + 'টি মান, আপনার ' + bn(a.length) + 'টি। লুপ বেশি চলছে, ডিবাগের printf রয়ে গেছে, বা একই জিনিস দুবার প্রিন্ট হচ্ছে।', 'Expected ' + b.length + ' values, you printed ' + a.length + '. A loop runs too long, a debug printf was left in, or something prints twice.'), L('অতিরিক্ত printf মুছুন, লুপের সীমা দেখুন।', 'Remove extra printf calls and check the loop limit.'));
    if (a.slice().sort().join(' ') === b.slice().sort().join(' ')) H(L('মানগুলো ঠিক, ক্রম ভুল', 'Right values, wrong order'), L('একই মানগুলো এসেছে কিন্তু অন্য ক্রমে।', 'The same values appear, but in a different order.'), L('প্রশ্নে চাওয়া ক্রমে প্রিন্ট করুন।', 'Print in the order the problem asks for.'));
  }
  for (const x of lint(code)) if (!x.soft || /division|ভাগ/.test(x.t)) H(x.t, x.w, x.f);
  if (prob && prob.wa) prob.wa.forEach(([re, t]) => { if (new RegExp(re).test(code)) H(L('এই সমস্যার বিশেষ টিপ', 'A tip for this problem'), t, ''); });
  if (!hints.length) H(L('উত্তর মেলেনি', 'The answer does not match'), L('প্রত্যাশিত আর আপনার আউটপুট পাশাপাশি দেখুন: প্রথম যেখানে আলাদা সেখান থেকেই ভুলের খোঁজ শুরু।', 'Compare the expected and your output side by side: start looking where they first differ.'), prob && prob.hint ? prob.hint : L('এই টেস্টের ইনপুট দিয়ে নিজে চালিয়ে ধাপে ধাপে মিলিয়ে দেখুন।', 'Run with this test\'s input and follow it step by step.'));
  return hints;
}

/* ---------------- হারনেস: সব টেস্ট এক রানে ---------------- */
function cstr(s) {
  const b = new TextEncoder().encode(s); let o = '"';
  for (const c of b) o += c === 34 ? '\\"' : c === 92 ? '\\\\' : c === 10 ? '\\n' : c >= 32 && c < 127 ? String.fromCharCode(c) : '\\' + c.toString(8).padStart(3, '0');
  return o + '"';
}
function harness(code, inputs) {
  return code.replace(/\s*$/, '\n') + `
/* ===== judge harness (not your code) ===== */
#undef main
#undef int
#undef long
#undef char
#undef void
#undef return
#undef t
#undef n
#undef f
#undef k
#undef c
#undef st
#undef ms
#undef buf
#undef left
#undef pid
#undef pi
#undef po
#undef pe
#undef wr
#undef no
#undef ne
#undef oe
#undef ee
#undef tle
#undef ole
#undef win
#undef io
#undef ie
#undef iw
#undef sig
#undef rl
#undef av
#undef rc
#undef H
#undef b
#undef i
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <signal.h>
#include <poll.h>
#include <time.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <sys/resource.h>
extern char **environ;
static const char *const jh_in[] = {${inputs.map(cstr).join(',') || '""'}};
static const long jh_len[] = {${inputs.map(s => new TextEncoder().encode(s).length).join(',') || '0'}};
static void jh_hex(const char *b, long n) { static const char H[] = "0123456789abcdef"; for (long i = 0; i < n; i++) { putchar(H[(unsigned char)b[i] >> 4]); putchar(H[(unsigned char)b[i] & 15]); } putchar('\\n'); }
static double jh_ms(void) { struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec * 1e3 + t.tv_nsec / 1e6; }
enum { JH_OUT = 16384, JH_ERR = 2048 };
static char jh_o[JH_OUT + 1], jh_e[JH_ERR + 1];
int main(void) {
  signal(SIGPIPE, SIG_IGN);
  for (int t = 0; t < ${inputs.length}; t++) {
    int pi[2], po[2], pe[2];
    if (pipe(pi) || pipe(po) || pipe(pe)) { printf("@@NOFORK\\n"); return 0; }
    fflush(stdout);
    double t0 = jh_ms();
    pid_t pid = fork();
    if (pid < 0) { printf("@@NOFORK\\n"); return 0; }
    if (pid == 0) {
      signal(SIGPIPE, SIG_DFL);
      dup2(pi[0], 0); dup2(po[1], 1); dup2(pe[1], 2);
      close(pi[0]); close(pi[1]); close(po[0]); close(po[1]); close(pe[0]); close(pe[1]);
      struct rlimit rl = {1, 2}; setrlimit(RLIMIT_CPU, &rl);
      alarm(3);
      char *av[] = {"main", NULL};
      int rc = ((int (*)(int, char **, char **))(void (*)(void))__user_main)(1, av, environ);
      fflush(NULL); _exit(rc & 255);
    }
    close(pi[0]); close(po[1]); close(pe[1]);
    long wr = 0, no = 0, ne = 0; int oe = 0, ee = 0, tle = 0, ole = 0, win = 1;
    if (jh_len[t] == 0) { close(pi[1]); win = 0; }
    while (!oe || !ee) {
      struct pollfd f[3]; int n = 0, io = -1, ie = -1, iw = -1;
      if (!oe) { f[n].fd = po[0]; f[n].events = POLLIN; io = n++; }
      if (!ee) { f[n].fd = pe[0]; f[n].events = POLLIN; ie = n++; }
      if (win) { f[n].fd = pi[1]; f[n].events = POLLOUT; iw = n++; }
      double left = 2500 - (jh_ms() - t0);
      if (left <= 0) { tle = 1; break; }
      if (poll(f, n, (int)left + 1) <= 0) continue;
      char buf[4096];
      if (io >= 0 && f[io].revents) { long k = read(po[0], buf, sizeof buf); if (k <= 0) oe = 1; else { long c = k; if (no + c > JH_OUT) { c = JH_OUT - no; ole = 1; } memcpy(jh_o + no, buf, c); no += c; if (ole) break; } }
      if (ie >= 0 && f[ie].revents) { long k = read(pe[0], buf, sizeof buf); if (k <= 0) ee = 1; else { long c = k; if (ne + c > JH_ERR) c = JH_ERR - ne; if (c > 0) { memcpy(jh_e + ne, buf, c); ne += c; } } }
      if (iw >= 0 && f[iw].revents) {
        if (f[iw].revents & (POLLERR | POLLHUP)) { close(pi[1]); win = 0; }
        else { long k = write(pi[1], jh_in[t] + wr, jh_len[t] - wr > 4096 ? 4096 : jh_len[t] - wr); if (k > 0) wr += k; if (k < 0 || wr >= jh_len[t]) { close(pi[1]); win = 0; } }
      }
    }
    if (win) close(pi[1]);
    if (tle || ole) kill(pid, SIGKILL);
    int st = 0; waitpid(pid, &st, 0);
    double ms = jh_ms() - t0;
    close(po[0]); close(pe[0]);
    int sig = WIFSIGNALED(st) ? WTERMSIG(st) : 0;
    if (sig == SIGXCPU || sig == SIGALRM) tle = 1;
    printf("@@T %d %d %d %d %d %.0f\\n", t, tle ? 1 : 0, ole ? 1 : 0, sig, WIFEXITED(st) ? WEXITSTATUS(st) : -1, ms);
    jh_hex(jh_o, no); jh_hex(jh_e, ne);
    if (tle) break;
  }
  printf("@@END\\n");
  return 0;
}
`;
}
const unhex = h => { const b = new Uint8Array((h || '').length >> 1); for (let i = 0; i < b.length; i++) b[i] = parseInt(h.substr(i * 2, 2), 16); return new TextDecoder().decode(b); };
const SIGN = { 11: 'SIGSEGV', 8: 'SIGFPE', 6: 'SIGABRT', 9: 'SIGKILL', 7: 'SIGBUS', 4: 'SIGILL', 24: 'SIGXCPU', 14: 'SIGALRM', 13: 'SIGPIPE' };

async function runAll(code, inputs) {
  const userLines = code.replace(/\s*$/, '\n').split('\n').length - 1;
  let r;
  try { r = await PG.exec(harness(code, inputs), { flags: ['-Dmain=__user_main'], mode: 'debug' }); }
  catch (e) { throw e; }
  /* main-এর নাম বদলানোয় C99-এর অন্তর্নিহিত "return 0" হারায়; সেই সতর্কবার্তা সরাই আর এক্সিট কোড উপেক্ষা করি
     renaming main loses C99's implicit "return 0": drop that warning and ignore the exit code */
  let noRet = false;
  if (r.cmsg) {
    const ls = r.cmsg.split('\n'), out = [];
    let fn = '', skip = false;
    for (const l of ls) {
      const h = l.match(/In function '([^']+)'/);
      if (h) { fn = h[1]; skip = false; out.push(l); continue; }
      if (/control reaches end of non-void function/.test(l) && (fn === '__user_main' || fn === 'main')) { noRet = true; skip = true; continue; }
      if (skip && /^\s+(\d+\s*)?\|/.test(l)) continue;
      skip = false; out.push(l);
    }
    r.cmsg = out.filter((l, i) => !/In function '/.test(l) || (out[i + 1] && /^main\.c:\d+/.test(out[i + 1]))).join('\n');
    if (!/\S/.test(r.cmsg.replace(/^main\.c: In function[^\n]*$/gm, ''))) r.cmsg = '';
  }
  const diags = parseDiag(r.cmsg);
  const userErr = diags.some(d => d.kind === 'error' && d.line <= userLines) || /undefined reference to `?'?(main|__user_main)/.test(r.cmsg);
  let drop = false;
  const cmsgUser = (r.cmsg || '').split('\n').filter(l => {
      const m = l.match(/^main\.c:(\d+):/);
      if (m) { drop = +m[1] > userLines; return !drop; }
      if (/^\s+(\d+\s*)?\|/.test(l)) return !drop;
      drop = false; return true;
    }).filter((l, i, a) => !/In function '/.test(l) || (a[i + 1] && /^main\.c:\d+/.test(a[i + 1]))).join('\n')
    .replace(/In function '__user_main'/g, "In function 'main'");
  if (!r.compiled && userErr) return { ce: true, cmsg: cmsgUser, userLines };
  if (r.compiled && /@@END/.test(r.stdout)) {
    const res = [], lines = r.stdout.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^@@T (\d+) (\d) (\d) (\d+) (-?\d+) (\d+)/); if (!m) continue;
      res[+m[1]] = { tle: m[2] === '1', ole: m[3] === '1', signal: +m[4] ? SIGN[+m[4]] || 'SIG' + m[4] : null, exit: noRet && !+m[4] ? 0 : +m[5], ms: +m[6], out: unhex(lines[i + 1]), err: unhex(lines[i + 2]) };
      i += 2;
    }
    return { res, cmsg: cmsgUser, userLines, mode: 'batch' };
  }
  /* fallback: টেস্ট-প্রতি আলাদা অনুরোধ (৩টি করে একসাথে) */
  const res = []; let first = null, k = 0;
  const worker = async () => {
    while (k < inputs.length) {
      const i = k++;
      const x = await PG.exec(code, { stdin: inputs[i] });
      if (!first) first = x;
      if (!x.compiled) { res[i] = { ce: true, cmsg: x.cmsg }; continue; }
      res[i] = { tle: /SIGKILL|SIGXCPU|SIGALRM/.test(x.signal || ''), ole: false, signal: /SIGKILL|SIGXCPU|SIGALRM/.test(x.signal || '') ? null : x.signal, exit: x.exit, ms: null, out: x.stdout, err: x.stderr };
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  if (res.some(x => x && x.ce)) return { ce: true, cmsg: res.find(x => x.ce).cmsg, userLines };
  return { res, cmsg: first ? first.cmsg : '', userLines, mode: 'each' };
}

/* মূল জাজ: prob = সমস্যা অবজেক্ট (id, tol…); tests = [[in, out]…] */
const bigWait = {};
function loadBig(id) {                       // বড় টেস্ট আলাদা ফাইলে, দরকার হলে লোড || big tests live in their own file
  window.JTB = window.JTB || {};
  if (!JT[id] || !JT[id].b || window.JTB[id]) return Promise.resolve();
  return bigWait[id] || (bigWait[id] = new Promise((ok, bad) => {
    const s = document.createElement('script');
    s.src = 'gen/big/' + id + '.js?v=' + (window.SITE_V || '');
    s.onload = () => ok(); s.onerror = () => { delete bigWait[id]; bad(new Error(L('বড় টেস্টগুলো লোড হলো না', 'Could not load the big tests'))); };
    document.head.appendChild(s);
  }));
}
const allTests = id => ((JT[id] && JT[id].t) || []).concat((window.JTB && window.JTB[id]) || []);
async function judge(prob, code, opt = {}) {
  if (!opt.tests) await loadBig(prob.id);
  const tests = opt.tests || allTests(prob.id);
  const R = await runAll(code, tests.map(t => t[0]));
  if (R.ce) return { verdict: 'CE', cmsg: R.cmsg, tests: [], passed: 0, total: tests.length, userLines: R.userLines };
  const rows = tests.map((t, i) => {
    const x = R.res[i];
    if (!x) return { v: 'SKIP', in: t[0], exp: t[1] };
    let v = 'AC';
    if (x.tle) v = 'TLE'; else if (x.ole) v = 'OLE'; else if (x.signal) v = 'RE'; else if (!same(x.out, t[1], prob.tol)) v = 'WA';
    return { v, ms: x.ms, in: t[0], exp: t[1], got: x.out, err: x.err, signal: x.signal, exit: x.exit };
  });
  const passed = rows.filter(r => r.v === 'AC').length;
  const firstBad = rows.find(r => r.v !== 'AC' && r.v !== 'SKIP');
  return { verdict: firstBad ? firstBad.v : 'AC', tests: rows, passed, total: tests.length, cmsg: R.cmsg, userLines: R.userLines, mode: R.mode };
}

const VNAME = {
  AC: [L('সঠিক উত্তর', 'Accepted'), 'ok'], WA: [L('ভুল উত্তর', 'Wrong Answer'), 'bad'], CE: [L('কম্পাইল এরর', 'Compilation Error'), 'bad'], RE: [L('রানটাইম এরর (ক্র্যাশ)', 'Runtime Error'), 'bad'],
  TLE: [L('সময় শেষ', 'Time Limit Exceeded'), 'warn'], OLE: [L('আউটপুট সীমা ছাড়িয়েছে', 'Output Limit Exceeded'), 'warn'], SKIP: [L('চালানো হয়নি', 'Skipped'), 'dim']
};
const clip = (s, n = 600) => { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n) + '\n… (' + L('আরও', 'more') + ')' : s; };
/* ফলাফলের HTML: verdict ব্যানার, টেস্ট টেবিল, প্রথম ভুল টেস্টের বিস্তারিত, ব্যাখ্যা */
function resultHTML(R, prob, code, opt = {}) {
  const [name, cls] = VNAME[R.verdict] || [R.verdict, 'bad'];
  const samples = prob.samples || 2;
  let h = '<div class="vd ' + cls + '"><b>' + (R.verdict === 'AC' ? '✓ ' : '✗ ') + name + '</b><span>' + (R.verdict === 'CE' ? L('প্রোগ্রাম কম্পাইল হয়নি', 'The program did not compile') : bn(R.passed) + ' / ' + bn(R.total) + L(' টেস্ট পাস', ' tests passed')) + '</span></div>';
  if (R.verdict === 'CE') {
    const pre = '<pre class="cerr">' + colorize(R.cmsg) + '</pre>';
    return h + pre + explainRun({ compiled: false, cmsg: R.cmsg }, code, '', { maxLine: R.userLines, lint: true });
  }
  h += '<div class="tgrid">' + R.tests.map((t, i) => '<span class="tc ' + (VNAME[t.v] || [0, 'bad'])[1] + '" title="' + esc((VNAME[t.v] || [t.v])[0]) + (t.ms != null ? ' · ' + t.ms + ' ms' : '') + '"><b>' + bn(i + 1) + '</b>' + t.v + (t.ms != null ? '<i>' + bn(t.ms) + 'ms</i>' : '') + (i < samples ? '<em>' + L('নমুনা', 'sample') + '</em>' : '') + '</span>').join('') + '</div>';
  const bi = R.tests.findIndex(t => t.v !== 'AC' && t.v !== 'SKIP');
  if (bi >= 0) {
    const t = R.tests[bi], hidden = bi >= samples && opt.hide;
    h += '<div class="fail"><h4>' + L('টেস্ট ', 'Test ') + bn(bi + 1) + (bi >= samples ? L(' (লুকানো টেস্ট)', ' (hidden test)') : L(' (নমুনা)', ' (sample)')) + ': ' + (VNAME[t.v] || [t.v])[0] + '</h4>';
    if (hidden) h += '<p class="dim">' + L('পরীক্ষা চলাকালীন লুকানো টেস্টের ইনপুট দেখানো হয় না। পরীক্ষা শেষে দেখতে পাবেন।', 'Hidden test inputs are not shown during the exam. You will see them when it ends.') + '</p>';
    else h += '<div class="io3"><div><span>' + L('ইনপুট', 'Input') + '</span><pre>' + esc(clip(t.in)) + '</pre></div><div><span>' + L('প্রত্যাশিত আউটপুট', 'Expected output') + '</span><pre>' + esc(clip(t.exp)) + '</pre></div><div><span>' + L('আপনার আউটপুট', 'Your output') + '</span><pre>' + diffMark(t.got, t.exp) + '</pre></div></div>';
    if (t.err && t.err.trim() && !hidden) h += '<pre class="cerr">' + esc(clip(t.err, 400)) + '</pre>';
    let cards = '';
    if (t.v === 'WA') cards = whyWrong(t.got, t.exp, t.in, code, prob).slice(0, 4).map(x => card(x, 'err')).join('');
    else if (t.v === 'RE') { const x = explainSignal(t.signal, code, t.err); cards = x ? card(x, 'err') : card({ t: sigText(t.signal), w: L('প্রোগ্রাম চলার মাঝে থেমে গেছে।', 'The program stopped in the middle.'), f: '' }, 'err'); }
    else if (t.v === 'TLE') cards = card(explainSignal('TLE', code, ''), 'warn');
    else if (t.v === 'OLE') cards = card({ t: L('খুব বেশি আউটপুট', 'Far too much output'), w: L('প্রোগ্রাম সীমার (১৬ KB) চেয়ে বেশি প্রিন্ট করছে; সাধারণত অসীম লুপের ভেতরে printf।', 'The program prints more than the limit (16 KB); usually a printf inside an endless loop.'), f: L('লুপের শর্ত দেখুন।', 'Check the loop condition.') }, 'warn');
    if (cards) h += '<div class="mks"><div class="mksH">🔍 ' + L('কোডির ব্যাখ্যা: সম্ভাব্য ভুল', 'Cody explains: the likely mistake') + '</div>' + cards + '</div>';
    h += '</div>';
  }
  const w = explainRun({ compiled: true, cmsg: R.cmsg }, code, 'x', { maxLine: R.userLines, lint: false });
  if (w && R.verdict !== 'AC') h += w.replace('mksH">🔍 ', 'mksH">⚠ ');
  return h;
}
function colorize(t) { const d = document.createElement('pre'); PG.colorErr(d, t || ''); return d.innerHTML; }
/* আপনার আউটপুটে প্রথম অমিল লাইন হাইলাইট */
function diffMark(got, exp) {
  const g = String(got || '').replace(/\s+$/, '').split('\n'), e = String(exp || '').replace(/\s+$/, '').split('\n');
  if (!g.join('').trim()) return '<span class="dim">' + L('(খালি)', '(empty)') + '</span>';
  let marked = false;
  return clip(g.map((l, i) => { const bad = !marked && toks(l).join(' ') !== toks(e[i] || '').join(' '); if (bad) marked = true; return bad ? '\u0001' + l + '\u0002' : l; }).join('\n'), 900)
    .split(/(\u0001[^\u0002]*\u0002)/).map(x => x[0] === '\u0001' ? '<mark>' + esc(x.slice(1, -1)) + '</mark>' : esc(x)).join('');
}

window.JUDGE = { loadBig, allTests, judge, explainRun, explainSignal, sigText, resultHTML, same, whyWrong, lint, harness, parseDiag, VNAME };
}
