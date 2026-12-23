/*@tests
The quick brown fox
jumps over
  the lazy dog.
---
one
---
-
---
a  b	c

d
@*/
#include <stdio.h>
#include <ctype.h>

int main(void) {
    int c, in = 0;
    long lines = 0, words = 0, chars = 0;
    while ((c = fgetc(stdin)) != EOF) {
        chars++;
        if (c == '\n') lines++;
        if (isspace(c)) in = 0;
        else if (!in) { in = 1; words++; }
    }
    printf("%ld %ld %ld\n", lines, words, chars);
    return 0;
}
