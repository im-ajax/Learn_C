/*@tests
1 2 3
---
-3 -4 5
---
0 0 0
---
7 9 11
---
-1000000000 999999999 -7
@*/
#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%d\n", (a % 2 == 0) + (b % 2 == 0) + (c % 2 == 0));
    return 0;
}
