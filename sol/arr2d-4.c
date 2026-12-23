/*@tests
3
1 2 3
4 5 6
9 8 9
---
1
7
---
2
1 2
3 4
@*/
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long d1 = 0, d2 = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            long long x;
            scanf("%lld", &x);
            if (i == j) d1 += x;
            if (i + j == n - 1) d2 += x;
        }
    printf("%lld %lld %lld\n", d1, d2, llabs(d1 - d2));
    return 0;
}
