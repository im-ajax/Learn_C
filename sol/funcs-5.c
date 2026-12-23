/*@tests
9875
---
7
---
0
---
999999999999999999
---
1000000000000000000
---
19
@*/
#include <stdio.h>

int digitSum(long long n) {
    int s = 0;
    while (n > 0) { s += n % 10; n /= 10; }
    return s;
}

int main(void) {
    long long n;
    scanf("%lld", &n);
    int steps = 0;
    while (n >= 10) {
        n = digitSum(n);
        steps++;
    }
    printf("%lld %d\n", n, steps);
    return 0;
}
