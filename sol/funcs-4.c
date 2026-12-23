/*@tests
12 18
---
7 13
---
1000000000 999999999
---
5 5
---
1 1000000000
@*/
#include <stdio.h>

long long gcd(long long a, long long b) {
    while (b) { long long t = a % b; a = b; b = t; }
    return a;
}

long long lcm(long long a, long long b) { return a / gcd(a, b) * b; }

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    printf("%lld %lld\n", gcd(a, b), lcm(a, b));
    return 0;
}
