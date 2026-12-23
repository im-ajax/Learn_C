/*@tests
4
1 2 3 4
---
3
-1000000000 -1000000000 -1000000000
---
1
0
@*/
#include <stdio.h>

int a[100000];

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long s = 0;
    for (int *p = a; p < a + n; p++) s += *p;
    printf("%lld\n", s);
    return 0;
}
