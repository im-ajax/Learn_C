/*@tests
12345
---
0
---
1000000000000000000
---
999999999999999999
@*/
#include <stdio.h>

int digitSum(long long n) { return n == 0 ? 0 : n % 10 + digitSum(n / 10); }

int main(void) {
    long long n;
    scanf("%lld", &n);
    printf("%d\n", digitSum(n));
    return 0;
}
