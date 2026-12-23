/*@tests
7.625
---
3
---
0.5
---
12.4999
---
999999.999
@*/
#include <stdio.h>

int main(void) {
    double x;
    scanf("%lf", &x);
    int whole = (int)x;
    printf("%d\n%.3f\n%d\n", whole, x - whole, (int)(x + 0.5));
    return 0;
}
