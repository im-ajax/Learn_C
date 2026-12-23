/*@tests
4
3 -1 8 2
---
1
-1000000000
@*/
/*@gen
xs = [random.randint(-10**9, 10**9) for _ in range(50000)]
tests.append('50000\n' + ' '.join(map(str, xs)))
@*/
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long *a = malloc(n * sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long s = 0, mx = a[0];
    for (int i = 0; i < n; i++) { s += a[i]; if (a[i] > mx) mx = a[i]; }
    printf("%lld %lld\n", s, mx);
    free(a);
    return 0;
}
