/*@tests
1 0 2
---
2 1 2
---
3 0 1
---
1 -2 0
@*/
#include <stdio.h>
#include <math.h>

double f1(double x) { return x * x - 2; }
double f2(double x) { return x * x * x - x - 1; }
double f3(double x) { return cos(x) - x; }

double bisect(double (*f)(double), double lo, double hi) {
    for (int i = 0; i < 200; i++) {
        double mid = (lo + hi) / 2;
        if ((f(lo) < 0) == (f(mid) < 0)) lo = mid;
        else hi = mid;
    }
    return (lo + hi) / 2;
}

int main(void) {
    int k;
    double lo, hi;
    scanf("%d %lf %lf", &k, &lo, &hi);
    double (*fs[3])(double) = {f1, f2, f3};
    printf("%.6f\n", bisect(fs[k - 1], lo, hi));
    return 0;
}
