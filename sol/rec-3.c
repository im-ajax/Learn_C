/*@tests
2 10 1000
---
3 0 7
---
5 3 1
---
1000000000 1000000000000000000 1000000007
---
0 0 13
---
7 123456789012345678 999999937
@*/
#include <stdio.h>

long long pw(long long a, long long b, long long m) {
    if (b == 0) return 1 % m;
    long long h = pw(a, b / 2, m);
    h = h * h % m;
    if (b % 2) h = h * a % m;
    return h;
}

int main(void) {
    long long a, b, m;
    scanf("%lld %lld %lld", &a, &b, &m);
    printf("%lld\n", pw(a % m, b, m));
    return 0;
}
