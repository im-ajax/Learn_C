/*@tests
Hello World
---
AEIOU aeiou xyz
---
rhythm
---
I love C programming!
@*/
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[1100];
    if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
    int c = 0;
    for (int i = 0; s[i]; i++) {
        char ch = tolower((unsigned char)s[i]);
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') c++;
    }
    printf("%d\n", c);
    return 0;
}
