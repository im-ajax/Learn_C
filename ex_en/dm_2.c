#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int cap = 2, n = 0, x;
    int *a = malloc(cap * sizeof *a);
    if (!a) return 1;
    while (scanf("%d", &x) == 1) {
        if (n == cap) {                                   // full: double it
            cap *= 2;
            int *t = realloc(a, cap * sizeof *a);         // into a temporary
            if (!t) { free(a); return 1; }
            a = t;
            printf("grew to %d\n", cap);
        }
        a[n++] = x;
    }
    long long s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    printf("%d numbers, sum %lld\n", n, s);
    free(a);
    return 0;
}
