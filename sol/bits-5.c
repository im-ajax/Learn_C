/*@tests
4 10
2 3 5 8
---
3 0
1 2 3
---
3 100
1 2 3
---
5 6
1 2 3 4 5
@*/
/*@gen
import random
random.seed(85)
n = 20
a = [random.randint(1, 1000) for _ in range(n)]
tests.append(f'{n} 5000\n' + ' '.join(map(str, a)) + '\n')
@*/
#include <stdio.h>

int main(void) {
    int n;
    long long T, a[20];
    scanf("%d %lld", &n, &T);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long count = 0;
    long first = -1;
    for (long m = 0; m < (1L << n); m++) {
        long long s = 0;
        for (int i = 0; i < n; i++) if (m >> i & 1) s += a[i];
        if (s == T) { count++; if (first < 0) first = m; }
    }
    printf("%ld\n", count);
    if (first < 0) printf("none\n");
    else {
        int sp = 0;
        for (int i = 0; i < n; i++) if (first >> i & 1) { printf(sp ? " %d" : "%d", i); sp = 1; }
        printf("\n");
    }
    return 0;
}
