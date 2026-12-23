/*@tests
10
---
1
---
2
---
100
---
1000000
---
10000000
@*/
#include <stdio.h>

char composite[10000001];          // গ্লোবাল: শুরুতে সব 0 || global: all zero at start

int main(void) {
    int n, count = 0;
    scanf("%d", &n);
    for (long long p = 2; p <= n; p++) {
        if (composite[p]) continue;
        count++;
        for (long long q = p * p; q <= n; q += p) composite[q] = 1;
    }
    printf("%d\n", count);
    return 0;
}
