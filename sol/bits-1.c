/*@tests
13
---
0
---
1
---
2147483647
---
1024
@*/
#include <stdio.h>

int main(void) {
    unsigned n;
    scanf("%u", &n);
    if (n == 0) { printf("0\n"); return 0; }
    int k = 31;
    while (!((n >> k) & 1)) k--;
    for (; k >= 0; k--) putchar((n >> k) & 1 ? '1' : '0');
    putchar('\n');
    return 0;
}
