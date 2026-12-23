/*@tests
2
---
1
---
97
---
91
---
1000000007
---
999999999989
---
999999999999
---
4
@*/
#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    int prime = n >= 2;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) { prime = 0; break; }
    }
    printf(prime ? "Prime\n" : "Not prime\n");
    return 0;
}
