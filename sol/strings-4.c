/*@tests
the quick brown fox
---
   lots    of   spaces   
---
one
---
a b c d e f g
@*/
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[1100];
    if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
    int words = 0, in = 0;
    for (int i = 0; s[i]; i++) {
        if (isspace((unsigned char)s[i])) in = 0;
        else if (!in) { in = 1; words++; }
    }
    printf("%d\n", words);
    return 0;
}
