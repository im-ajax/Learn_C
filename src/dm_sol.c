//@in 5
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long *a = calloc(n, sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < n; i++) a[i] = (long long)(i + 1) * (i + 1);
    for (int i = 0; i < n; i++) printf("%lld ", a[i]);
    printf("\n");
    long long *t = realloc(a, 2 * n * sizeof *a);
    if (!t) { free(a); return 1; }
    a = t;
    for (int i = n; i < 2 * n; i++) a[i] = (long long)(i + 1) * (i + 1);
    for (int i = 0; i < 2 * n; i++) printf("%lld ", a[i]);
    printf("\n");
    free(a);
    return 0;
}
