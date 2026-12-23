/*@tests
17 5
---
-17 5
---
10 -3
---
0 7
---
10000 1
@*/
#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\n%d\n%d\n%d\n%d\n", a + b, a - b, a * b, a / b, a % b);
    return 0;
}
