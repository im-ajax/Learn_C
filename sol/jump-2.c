/*@tests
5 3 -2 10 0
---
0
---
7
8
0
5
---
1000000000 1000000000 1000000000 0
@*/
#include <stdio.h>

int main(void) {
    long long sum = 0, x;
    while (scanf("%lld", &x) == 1) {
        if (x == 0) break;
        sum += x;
    }
    printf("%lld\n", sum);
    return 0;
}
