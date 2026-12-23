/*@tests
7 4
2 5 5 5 8 12 16
5 2 16 3
---
1 2
10
10 11
@*/
/*@gen
import random
random.seed(83)
n, q = 30000, 1500
a = sorted(random.randint(-10**9, 10**9) for _ in range(n))
qs = [random.choice(a) if random.random() < .5 else random.randint(-10**9, 10**9) for _ in range(q)]
tests.append(f'{n} {q}\n' + ' '.join(map(str, a)) + '\n' + ' '.join(map(str, qs)) + '\n')
@*/
#include <stdio.h>

static int a[200005];

int main(void) {
    int n, q;
    scanf("%d %d", &n, &q);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    while (q--) {
        int x, lo = 0, hi = n - 1, ans = -1;
        scanf("%d", &x);
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) { if (a[mid] == x) ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        printf("%d\n", ans);
    }
    return 0;
}
