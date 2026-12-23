/*@tests
1000 1000
---
50000 50000
---
-46341 46341
---
-46340 46340
---
2147483647 1
---
-2147483648 1
---
65536 32768
---
-65536 32768
@*/
#include <stdio.h>
#include <limits.h>

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    long long p = a * b;
    if (p < INT_MIN || p > INT_MAX)
        printf("OVERFLOW\n");
    else
        printf("%lld\n", p);
    return 0;
}
