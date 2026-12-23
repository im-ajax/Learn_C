/*@tests
5
3 9 2 7 1
---
4
1 2 3 4
---
6
-5 -1 -9 -3 -2 -8
---
1
42
@*/
#include <stdio.h>

static long long next(void) { long long x; scanf("%lld", &x); return x; }
static inline long long bigger(long long a, long long b) { return a > b ? a : b; }
#define BIGGER(a, b) bigger((a), (b))

int main(void) {
    int n;
    scanf("%d", &n);
    long long best = next();
    for (int i = 1; i < n; i++) best = BIGGER(best, next());
    printf("%lld\n", best);
    return 0;
}
