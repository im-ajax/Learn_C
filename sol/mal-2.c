/*@tests
5
1 2 3 4 5
---
3
1000000000 1000000000 -7
---
1
0
@*/
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long *a = malloc(n * sizeof *a), *p = malloc(n * sizeof *p);
    if (!a || !p) return 1;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) p[i] = (i ? p[i - 1] : 0) + a[i];
    for (int i = 0; i < n; i++) printf(i ? " %lld" : "%lld", p[i]);
    printf("\n");
    free(a);
    free(p);
    return 0;
}
