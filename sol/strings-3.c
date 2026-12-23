/*@tests
Was it a car or a cat I saw?
---
hello
---
A man, a plan, a canal: Panama
---
12321
---
ab
---
!!!
@*/
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char s[1100];
    if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
    int i = 0, j = (int)strlen(s) - 1, ok = 1;
    while (i < j) {
        if (!isalnum((unsigned char)s[i])) { i++; continue; }
        if (!isalnum((unsigned char)s[j])) { j--; continue; }
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j])) { ok = 0; break; }
        i++; j--;
    }
    printf(ok ? "Yes\n" : "No\n");
    return 0;
}
