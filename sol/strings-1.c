/*@tests
hello
---
a
---
Programming
@*/
#include <stdio.h>

int main(void) {
    char s[101];
    scanf("%100s", s);
    int n = 0;
    while (s[n]) n++;
    printf("%d\n", n);
    for (int i = n - 1; i >= 0; i--) putchar(s[i]);
    putchar('\n');
    return 0;
}
