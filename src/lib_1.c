#include <stdio.h>
#include <math.h>

int main(void) {
    double x1 = 1, y1 = 2, x2 = 4, y2 = 6;
    double d = sqrt(pow(x2 - x1, 2) + pow(y2 - y1, 2));      // পিথাগোরাস || Pythagoras
    printf("distance = %.2f\n", d);
    printf("hypot    = %.2f\n", hypot(x2 - x1, y2 - y1));    // একই কাজ, নিরাপদে || the same, safely
    printf("floor(-2.5) = %.0f, ceil(-2.5) = %.0f, round(-2.5) = %.0f\n", floor(-2.5), ceil(-2.5), round(-2.5));
    printf("fabs(-3.75) = %.2f, log10(1000) = %.0f\n", fabs(-3.75), log10(1000));
    double pi = acos(-1);
    printf("pi = %.6f, sin(pi/6) = %.3f\n", pi, sin(pi / 6));
    double a = 0.1 + 0.2;
    printf("0.1 + 0.2 == 0.3? %s; close enough? %s\n", a == 0.3 ? "yes" : "no", fabs(a - 0.3) < 1e-9 ? "yes" : "no");
    long long p = 1;
    for (int i = 0; i < 18; i++) p *= 10;                    // পূর্ণসংখ্যার ঘাত লুপে || integer powers with a loop
    printf("10^18 = %lld\n", p);
    return 0;
}
