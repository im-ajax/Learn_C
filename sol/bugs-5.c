/*@tests
6
2 + 3
9223372036854775807 + 1
-9223372036854775808 + -1
3037000499 * 3037000499
3037000500 * 3037000500
-9223372036854775808 * -1
---
3
0 * -9223372036854775808
-5 * 7
4611686018427387904 + 4611686018427387903
@*/
#include <stdio.h>

int main(void) {
    int q;
    scanf("%d", &q);
    while (q--) {
        long long a, b, r;
        char op;
        scanf("%lld %c %lld", &a, &op, &b);
        int bad = op == '+' ? __builtin_add_overflow(a, b, &r) : __builtin_mul_overflow(a, b, &r);
        if (bad) printf("overflow\n"); else printf("%lld\n", r);
    }
    return 0;
}
