/*@tests
9
-2 1 -3 4 -1 2 1 -5 4
---
3
-3 -1 -2
---
1
5
---
5
1000000000 1000000000 -1 1000000000 1000000000
@*/
/*@gen
xs = [random.randint(-10**9, 10**9) for _ in range(50000)]
tests.append('50000\n' + ' '.join(map(str, xs)))
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long best, cur, x;
    scanf("%lld", &x);
    best = cur = x;
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        cur = cur + x > x ? cur + x : x;        // Kadane
        if (cur > best) best = cur;
    }
    printf("%lld\n", best);
    return 0;
}
