/*@tests
7
---
1
---
-3
---
1000000
@*/
#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    for (int i = 1; i <= 10; i++) printf("%lld x %d = %lld\n", n, i, n * i);
    return 0;
}
