/*@tests
5
3 9 -2 7 1
---
3
-5 -1 -9
---
1
1000000000
@*/
/*@gen
xs = [random.randint(-10**9, 10**9) for _ in range(50000)]
tests.append('50000\n' + ' '.join(map(str, xs)))
@*/
#include <stdio.h>

int a[100000];

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long sum = 0;
    int mx = a[0], mn = a[0];
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] > mx) mx = a[i];
        if (a[i] < mn) mn = a[i];
    }
    printf("%lld %d %d\n", sum, mx, mn);
    return 0;
}
