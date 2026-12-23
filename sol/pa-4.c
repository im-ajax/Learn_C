/*@tests
8
1 1 2 3 3 3 7 9
---
1
5
---
5
2 2 2 2 2
---
6
-3 -3 -1 0 0 4
@*/
#include <stdio.h>

int main(void) {
    int n, a[1000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int *w = a + 1;
    for (int *r = a + 1; r < a + n; r++)
        if (*r != *(w - 1)) *w++ = *r;
    int m = w - a;
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
