/*@tests
3 4
---
2000000000 2000000000
---
-2000000000 2000000000
---
123456 654321
---
0 -5
@*/
#include <stdio.h>

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    printf("%lld\n", a * b);
    return 0;
}
