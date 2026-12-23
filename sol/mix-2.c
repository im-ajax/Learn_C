/*@tests
5
121 123 0 10 1000000000000000001
---
3
7 1221 12321
@*/
#include <stdio.h>

int main(void) {
    int q;
    scanf("%d", &q);
    while (q--) {
        unsigned long long x, r = 0;
        scanf("%llu", &x);
        for (unsigned long long t = x; t; t /= 10) r = r * 10 + t % 10;
        printf("%s\n", r == x ? "yes" : "no");
    }
    return 0;
}
