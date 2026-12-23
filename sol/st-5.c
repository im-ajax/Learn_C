/*@tests
1/6 1/3
---
1/2 1/2
---
-1/4 1/4
---
3/-5 1/10
---
5/7 -3/14
---
1000000/999999 -1/1000000
@*/
#include <stdio.h>
#include <stdlib.h>

struct Frac { long long num, den; };

long long gcd(long long a, long long b) { a = llabs(a); b = llabs(b); while (b) { long long t = a % b; a = b; b = t; } return a; }

struct Frac add(struct Frac a, struct Frac b) {
    struct Frac r = {a.num * b.den + b.num * a.den, a.den * b.den};
    long long g = gcd(r.num, r.den);
    if (g) { r.num /= g; r.den /= g; }
    if (r.den < 0) { r.num = -r.num; r.den = -r.den; }
    if (r.num == 0) r.den = 1;
    return r;
}

int main(void) {
    struct Frac a, b;
    scanf("%lld/%lld %lld/%lld", &a.num, &a.den, &b.num, &b.den);
    struct Frac r = add(a, b);
    printf("%lld/%lld\n", r.num, r.den);
    return 0;
}
