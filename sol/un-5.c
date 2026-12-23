/*@tests
1
---
-2.5
---
0.1
---
0
---
3.4e38
@*/
#include <stdio.h>
#include <stdint.h>

union FB { float f; uint32_t u; };

int main(void) {
    union FB x;
    scanf("%f", &x.f);
    printf("%08X %u %u %u\n", (unsigned)x.u, (unsigned)(x.u >> 31), (unsigned)((x.u >> 23) & 0xFF), (unsigned)(x.u & 0x7FFFFF));
    return 0;
}
