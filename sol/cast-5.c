/*@tests
70 80 90 60 50
---
100 100 100 100 100
---
0 0 0 0 1
---
55 56 57 58 59
@*/
#include <stdio.h>

int main(void) {
    int a, b, c, d, e;
    scanf("%d %d %d %d %d", &a, &b, &c, &d, &e);
    double avg = (a + b + c + d + e) / 5.0;
    printf("%.2f\n%d\n", avg, (a > avg) + (b > avg) + (c > avg) + (d > avg) + (e > avg));
    return 0;
}
