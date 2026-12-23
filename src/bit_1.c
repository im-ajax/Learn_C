#include <stdio.h>

void printBits(unsigned x) {               // ৮ বিট দেখাই || show 8 bits
    for (int k = 7; k >= 0; k--) putchar((x >> k) & 1 ? '1' : '0');
}

int main(void) {
    unsigned x = 0x29;                     // 0010 1001 = 41
    printf("x        = "); printBits(x); printf("  (%u, hex %X)\n", x, x);
    printf("set 1    = "); printBits(x | (1u << 1)); printf("\n");    // বিট ১ চালু || turn bit 1 on
    printf("clear 3  = "); printBits(x & ~(1u << 3)); printf("\n");   // বিট ৩ বন্ধ || turn bit 3 off
    printf("toggle 7 = "); printBits(x ^ (1u << 7)); printf("\n");    // বিট ৭ উল্টানো || flip bit 7
    printf("bit 5 is %u, bit 4 is %u\n", (x >> 5) & 1, (x >> 4) & 1);
    printf("x << 2 = %u, x >> 2 = %u\n", x << 2, x >> 2);          // ×4 আর ÷4 || ×4 and ÷4
    printf("12 & 10 = %d, 12 | 10 = %d, 12 ^ 10 = %d\n", 12 & 10, 12 | 10, 12 ^ 10);
    return 0;
}
