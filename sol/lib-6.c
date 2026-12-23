/*@tests
5
3 1 4 1 5
---
4
10 20 30 40
---
1
-7
---
6
2 2 3 3 1 1000000000
@*/
#include <stdio.h>
#include <stdlib.h>

static long long a[200005];
int cmp(const void *x, const void *y) { long long p = *(const long long *)x, q = *(const long long *)y; return (p > q) - (p < q); }

int main(void) {
    int n;
    scanf("%d", &n);
    long long sum = 0;
    for (int i = 0; i < n; i++) { scanf("%lld", &a[i]); sum += a[i]; }
    qsort(a, n, sizeof a[0], cmp);
    double med = n % 2 ? a[n / 2] : (a[n / 2 - 1] + a[n / 2]) / 2.0;
    long long mode = a[0];
    int best = 0;
    for (int i = 0, j; i < n; i = j) {
        for (j = i; j < n && a[j] == a[i]; j++) {}
        if (j - i > best) { best = j - i; mode = a[i]; }
    }
    printf("%.2f\n%.1f\n%lld\n%lld\n", (double)sum / n, med, mode, a[n - 1] - a[0]);
    return 0;
}
