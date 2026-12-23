/*@tests
3 4 5
---
1 1 3
---
2.5 2.5 2.5
---
1 2 3
@*/
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);
    if (a + b <= c || a + c <= b || b + c <= a) { printf("invalid\n"); return 0; }
    double s = (a + b + c) / 2;
    printf("%.3f\n", sqrt(s * (s - a) * (s - b) * (s - c)));
    return 0;
}
