/*@tests
5
4 8 15 16 23
---
1
-7
---
3
1000000000 1000000000 -1000000000
@*/
#include <stdio.h>

int a[100000];

void stats(const int *a, int n, int *mn, int *mx, double *avg) {
    long long s = 0;
    *mn = *mx = a[0];
    for (int i = 0; i < n; i++) {
        s += a[i];
        if (a[i] < *mn) *mn = a[i];
        if (a[i] > *mx) *mx = a[i];
    }
    *avg = (double)s / n;
}

int main(void) {
    int n, mn, mx;
    double avg;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    stats(a, n, &mn, &mx, &avg);
    printf("%d %d %.2f\n", mn, mx, avg);
    return 0;
}
