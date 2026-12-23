#include <stdio.h>
#include <math.h>

int main(void) {
    double v[] = {2.3, 2.5, 2.7, -2.3, -2.5, -2.7};
    printf("%6s %6s %6s %6s %6s\n", "x", "(int)", "round", "floor", "ceil");
    for (int i = 0; i < 6; i++) {
        double x = v[i];
        printf("%6.1f %6d %6.0f %6.0f %6.0f\n", x, (int)x, round(x), floor(x), ceil(x));
    }
    return 0;
}
