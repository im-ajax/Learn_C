/*@tests
5 3 9 1 7
---
4 4 1 2
---
42
---
10 -10
@*/
/*@gen
tests.append(' '.join(str(random.randint(-10**9, 10**9)) for _ in range(50000)))
@*/
#include <stdio.h>
#include <stdlib.h>

int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int cap = 4, n = 0;
    long long *a = malloc(cap * sizeof *a), x, s = 0;
    if (!a) return 1;
    while (scanf("%lld", &x) == 1) {
        if (n == cap) {
            cap *= 2;
            long long *t = realloc(a, cap * sizeof *a);
            if (!t) { free(a); return 1; }
            a = t;
        }
        a[n++] = x;
        s += x;
    }
    qsort(a, n, sizeof *a, cmp);
    printf("%d %lld %lld\n", n, s, a[(n - 1) / 2]);
    free(a);
    return 0;
}
