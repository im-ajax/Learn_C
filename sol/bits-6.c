/*@tests
4
1 1
2147483648 1
5 0
4294967295 37
---
2
305419896 4
0 99
@*/
#include <stdio.h>
#include <stdint.h>

int main(void) {
    int q;
    scanf("%d", &q);
    while (q--) {
        unsigned long long xin;
        int k;
        scanf("%llu %d", &xin, &k);
        uint32_t x = (uint32_t)xin, rev = 0;
        for (int i = 0; i < 32; i++) if (x >> i & 1) rev |= 1u << (31 - i);
        k %= 32;
        uint32_t rot = k ? (x << k) | (x >> (32 - k)) : x;
        printf("%u %u\n", rev, rot);
    }
    return 0;
}
