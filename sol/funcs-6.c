/*@tests
2 10
---
2 -2
---
1.5 3
---
-3 3
---
10 0
---
0.5 -4
---
-2 -3
@*/
#include <stdio.h>

double power(double x, int n) {
    double r = 1;
    int k = n < 0 ? -n : n;
    for (int i = 0; i < k; i++) r *= x;
    return n < 0 ? 1 / r : r;
}

int main(void) {
    double x;
    int n;
    scanf("%lf %d", &x, &n);
    printf("%.6f\n", power(x, n));
    return 0;
}
