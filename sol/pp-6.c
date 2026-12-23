/*@tests
4
i 3 9
d 2.5 1.25
i -4 -7
d -0.001 -0.002
---
1
d 3.14159 3.14158
@*/
#include <stdio.h>

static int maxInt(int a, int b) { return a > b ? a : b; }
static double maxDouble(double a, double b) { return a > b ? a : b; }
#define MAXOF(a, b) _Generic((a), int: maxInt, double: maxDouble)(a, b)

int main(void) {
    int q;
    scanf("%d", &q);
    while (q--) {
        char t;
        scanf(" %c", &t);
        if (t == 'i') { int a, b; scanf("%d %d", &a, &b); printf("%d\n", MAXOF(a, b)); }
        else { double a, b; scanf("%lf %lf", &a, &b); printf("%.3f\n", MAXOF(a, b)); }
    }
    return 0;
}
