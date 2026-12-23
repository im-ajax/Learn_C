/*@tests
7
---
-12
---
1000000000
---
0
@*/
#include <stdio.h>

long long square(long long x) { return x * x; }

int main(void) {
    long long n;
    scanf("%lld", &n);
    printf("%lld\n", square(n));
    return 0;
}
