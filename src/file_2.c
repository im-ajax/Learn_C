//@in The quick brown fox
//@in jumps over
//@in   the lazy dog.
#include <stdio.h>
#include <ctype.h>

int main(void) {
    int c;                                     // int, char নয়! || int, not char!
    long lines = 0, words = 0, chars = 0;
    int inWord = 0;
    while ((c = fgetc(stdin)) != EOF) {        // stdin-ও একটা FILE * || stdin is a FILE * too
        chars++;
        if (c == '\n') lines++;
        if (isspace(c)) inWord = 0;
        else if (!inWord) { inWord = 1; words++; }
    }
    printf("%ld lines, %ld words, %ld chars\n", lines, words, chars);
    return 0;
}
