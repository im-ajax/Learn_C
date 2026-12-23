/*@tests
5
---
0
---
-3
---
1000000
@*/
#include <stdio.h>

int main(void) {
    int x;
    scanf("%d", &x);
    int a = x++;
    int b = ++x;
    int c = x--;
    int d = --x;
    printf("%d %d %d %d %d\n", a, b, c, d, x);
    return 0;
}
