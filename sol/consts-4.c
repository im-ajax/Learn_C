/*@tests
1
---
0
---
100
---
1000000
@*/
#include <stdio.h>

#define DAYS_PER_YEAR 365
#define SECONDS_PER_DAY (24 * 60 * 60)

int main(void) {
    long long n;
    scanf("%lld", &n);
    printf("%lld\n", n * DAYS_PER_YEAR * SECONDS_PER_DAY);
    return 0;
}
