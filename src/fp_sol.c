#include <stdio.h>
#include <math.h>

double integrate(double (*f)(double), double a, double b, int n) {
    double h = (b - a) / n, s = 0;
    for (int i = 0; i < n; i++) s += f(a + (i + 0.5) * h) * h;   // মাঝবিন্দু নিয়ম || the midpoint rule
    return s;
}

double sq(double x) { return x * x; }

int main(void) {
    printf("integral of x^2 on [0,1] = %.6f\n", integrate(sq, 0, 1, 1000));
    printf("integral of sin on [0,1] = %.6f\n", integrate(sin, 0, 1, 1000));
    return 0;
}
