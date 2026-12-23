/*@tests
7 2
---
1 3
---
-10 4
---
100 7
---
0 9
@*/
#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%.3f\n", (double)a / b);
    return 0;
}
