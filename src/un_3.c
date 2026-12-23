#include <stdio.h>
#include <stdint.h>

union Num {
    uint32_t u;
    float f;
    unsigned char bytes[4];
};

int main(void) {
    union Num n;
    printf("sizeof(union Num) = %zu\n", sizeof n);   // সবচেয়ে বড়টার মাপ || the size of the largest
    n.f = 1.0f;                                       // float হিসেবে লেখা || written as a float
    printf("1.0f as bits: 0x%08X\n", (unsigned)n.u);  // বিট হিসেবে পড়া || read as bits
    n.u = 0x11223344;
    printf("bytes in memory: %02X %02X %02X %02X\n", n.bytes[0], n.bytes[1], n.bytes[2], n.bytes[3]);   // little-endian
    return 0;
}
