/*@tests
12345
---
1200
---
0
---
7
---
1000000000000000000
---
999999999999999999
@*/
#include <stdio.h>

int main(void) {
    long long n, rev = 0;
    int digits = 0;
    scanf("%lld", &n);
    do {                                  // n = 0 হলেও একবার চলে || runs once even for n = 0
        rev = rev * 10 + n % 10;
        digits++;
        n /= 10;
    } while (n > 0);
    printf("%d %lld\n", digits, rev);
    return 0;
}
