/*@tests
2
1 2
---
3
1000000000 1000000000 1000000000
---
4
-1 -2 -3 -4
---
1
7
@*/
#include <stdio.h>

int main(void) {
    int n;
    long long s = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) { long long x; scanf("%lld", &x); s += x; }
    printf("%.2f\n", (double)s / n);
    return 0;
}
