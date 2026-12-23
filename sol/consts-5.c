/*@tests
1000 10 2
---
5000 0 10
---
100 5.5 0
---
2500.50 7.25 30
@*/
#include <stdio.h>
#include <math.h>

int main(void) {
    double p, r;
    int n;
    scanf("%lf %lf %d", &p, &r, &n);
    printf("%.2f\n", p * pow(1 + r / 100, n));
    return 0;
}
