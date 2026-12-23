#include <stdio.h>

int main(void) {
    int a[] = {4, 7, 2, 7, 4, 9, 2};       // শুধু 9 একা || only 9 is alone
    int x = 0;
    for (int i = 0; i < 7; i++) x ^= a[i]; // জোড়া মুছে যায় || pairs cancel out
    printf("lone number: %d\n", x);

    unsigned vals[] = {1, 6, 8, 12, 40, 64};
    for (int i = 0; i < 6; i++) {
        unsigned v = vals[i];
        int bits = 0;
        for (unsigned t = v; t; t &= t - 1) bits++;          // প্রতি ধাপে নিচের ১ মুছি || clear the lowest 1 each time
        printf("%2u: %d ones, power of two? %s, lowest 1 = %u\n",
               v, bits, (v & (v - 1)) == 0 ? "yes" : "no", v & -v);
    }
    return 0;
}
