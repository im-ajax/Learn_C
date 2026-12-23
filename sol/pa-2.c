/*@tests
5
1 2 3 4 5
---
1
9
---
4
-1 0 0 -1
@*/
#include <stdio.h>

int main(void) {
    int n, a[1000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int *l = a, *r = a + n - 1; l < r; l++, r--) { int t = *l; *l = *r; *r = t; }
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
