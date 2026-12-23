/*@tests
10 5 3 7 4 5
---
-8 2 -3 1 -5 7
---
0 0 0 0 1 1
---
1000 1000 1000 1000 7 3
@*/
#include <stdio.h>

int main(void) {
    long long x, a, b, c, d, e;
    scanf("%lld %lld %lld %lld %lld %lld", &x, &a, &b, &c, &d, &e);
    x += a; printf("%lld ", x);
    x *= b; printf("%lld ", x);
    x -= c; printf("%lld ", x);
    x /= d; printf("%lld ", x);
    x %= e; printf("%lld\n", x);
    return 0;
}
