/*@tests
70 80 91
---
100 100 100
---
0 0 1
---
33 33 34
---
1 2 2
@*/
#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%.2f\n", (a + b + c) / 3.0);   // 3.0: দশমিক ভাগ || 3.0: decimal division
    return 0;
}
