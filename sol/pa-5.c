/*@tests
3
1 4 9
4
2 3 10 11
---
1
5
1
5
---
2
-5 -1
3
-9 -8 -7
@*/
#include <stdio.h>

int main(void) {
    int n, m, a[1000], b[1000], c[2000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &m);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    int *p = a, *q = b, *w = c;
    while (p < a + n && q < b + m) *w++ = (*p <= *q) ? *p++ : *q++;
    while (p < a + n) *w++ = *p++;
    while (q < b + m) *w++ = *q++;
    for (int i = 0; i < n + m; i++) printf(i ? " %d" : "%d", c[i]);
    printf("\n");
    return 0;
}
