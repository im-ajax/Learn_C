/*@tests
255
---
8
---
0
---
1000000000
---
4096
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d %o %x\n", n, n, n);
    return 0;
}
