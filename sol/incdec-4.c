/*@tests
3 4
---
0 0
---
-5 2
---
1000 -1000
@*/
#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    a += b++;
    b *= --a;
    printf("%d %d\n", a, b);
    return 0;
}
