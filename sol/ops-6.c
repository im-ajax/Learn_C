/*@tests
3 9 5
---
-1 -1 -1
---
10 -20 30
---
7 7 2
---
-2147483648 2147483647 0
@*/
#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int mx = a > b ? a : b;
    mx = mx > c ? mx : c;
    int mn = a < b ? a : b;
    mn = mn < c ? mn : c;
    printf("%d %d\n", mx, mn);
    return 0;
}
