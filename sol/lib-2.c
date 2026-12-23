/*@tests
5
3 -1 4 1 5
---
4
2000000000 -2000000000 0 -2000000000
@*/
/*@gen
import random
random.seed(92)
n = 1000
a = [random.randint(-2 * 10**9, 2 * 10**9) for _ in range(n)]
tests.append(f'{n}\n' + ' '.join(map(str, a)) + '\n')
@*/
#include <stdio.h>
#include <stdlib.h>

static long long a[200005];
int desc(const void *x, const void *y) { long long p = *(const long long *)x, q = *(const long long *)y; return (p < q) - (p > q); }

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, n, sizeof a[0], desc);
    for (int i = 0; i < n; i++) printf("%lld%c", a[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
