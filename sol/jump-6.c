/*@tests
10 20
---
10 1000
---
5 0
---
1000000 1000000000000
---
1 1
---
6 3
@*/
#include <stdio.h>

int main(void) {
    long long n, limit, sum = 0, last = 0;
    scanf("%lld %lld", &n, &limit);
    for (long long i = 1; i <= n; i++) {
        if (i % 3 == 0) continue;
        if (sum + i > limit) break;
        sum += i;
        last = i;
    }
    printf("%lld %lld\n", last, sum);
    return 0;
}
