/*@tests
1 -3 2
---
1 2 1
---
1 0 1
---
-1 0 4
---
2 5 -3
---
1 0 0
---
-2 4 -2
@*/
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);
    double D = b * b - 4 * a * c;
    if (D < 0) {
        printf("No real roots\n");
    } else if (D == 0) {
        printf("%.2f\n", -b / (2 * a) + 0.0);          // + 0.0: -0.00 এড়াতে || + 0.0 avoids -0.00
    } else {
        double r1 = (-b - sqrt(D)) / (2 * a), r2 = (-b + sqrt(D)) / (2 * a);
        if (r1 > r2) { double t = r1; r1 = r2; r2 = t; }
        printf("%.2f %.2f\n", r1 + 0.0, r2 + 0.0);
    }
    return 0;
}
