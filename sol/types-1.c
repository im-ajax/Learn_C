/*@tests
1
---
2.5
---
10000
---
0.1
@*/
#include <stdio.h>

int main(void) {
    double r;
    scanf("%lf", &r);
    printf("%.2f\n", 3.14159265358979 * r * r);
    return 0;
}
