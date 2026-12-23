/*@tests
1
---
0
---
7
---
100000
@*/
#include <stdio.h>

#define HOURS_PER_DAY 24
#define MINUTES_PER_HOUR 60

int main(void) {
    long long d;
    scanf("%lld", &d);
    printf("%lld\n%lld\n", d * HOURS_PER_DAY, d * HOURS_PER_DAY * MINUTES_PER_HOUR);
    return 0;
}
