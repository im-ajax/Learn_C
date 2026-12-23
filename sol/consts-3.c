/*@tests
1.609344
---
10
---
0
---
42.195
@*/
#include <stdio.h>

int main(void) {
    const double KM_PER_MILE = 1.609344;
    const int FEET_PER_MILE = 5280;
    double k;
    scanf("%lf", &k);
    double miles = k / KM_PER_MILE;
    printf("%.3f\n%.1f\n", miles, miles * FEET_PER_MILE);
    return 0;
}
