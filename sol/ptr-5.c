/*@tests
6
4 7 1 7 9 1
4
7 1 5 9
---
1
3
2
3 4
@*/
#include <stdio.h>

int *findFirst(int *a, int n, int x) {
    for (int *p = a; p < a + n; p++)
        if (*p == x) return p;
    return NULL;
}

int main(void) {
    int n, a[1000], q;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &q);
    while (q--) {
        int x;
        scanf("%d", &x);
        int *p = findFirst(a, n, x);
        printf("%ld\n", p ? (long)(p - a) : -1L);
    }
    return 0;
}
