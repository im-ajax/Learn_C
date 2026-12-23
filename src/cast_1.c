//@warn
#include <stdio.h>

int main(void) {
    int i = 7;
    double d = 2.5;
    printf("i + d = %f\n", i + d);    // int → double
    printf("i / 2 = %d\n", i / 2);    // দুটোই int || both int
    printf("i / 2.0 = %f\n", i / 2.0);

    int k = d * 3;                    // 7.5 → 7: অ্যাসাইনমেন্টে কাটে || cut on assignment
    printf("k = %d\n", k);

    char c = 'A';
    int code = c;                     // char → int: কিছু হারায় না || nothing is lost
    printf("code = %d\n", code);
    return 0;
}
