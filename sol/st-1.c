/*@tests
0 0 3 4
---
1.5 2.5 1.5 2.5
---
-1 -1 2 3
---
100000 0 0 100000
@*/
#include <stdio.h>
#include <math.h>

struct Point { double x, y; };

int main(void) {
    struct Point a, b;
    scanf("%lf %lf %lf %lf", &a.x, &a.y, &b.x, &b.y);
    printf("%.2f\n", hypot(a.x - b.x, a.y - b.y));
    return 0;
}
