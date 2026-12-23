/*@tests
hello
---
Mixed123
---
z
@*/
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[101], up[101];
    scanf("%100s", s);
    char *p = s;
    while (*p) p++;
    printf("%ld\n", (long)(p - s));
    char *d = up;
    for (char *q = s; *q; q++) *d++ = toupper((unsigned char)*q);
    *d = '\0';
    printf("%s\n", up);
    return 0;
}
