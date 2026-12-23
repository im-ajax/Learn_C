//@warn
#include <stdio.h>

int main(void) {
    int score = 40, total;
    if (score = 100)                       // বাগ ১: == নয় || bug 1: not ==
        printf("perfect!\n");
    printf("total = %d\n", total);         // বাগ ২: total-এ মান নেই || bug 2: total has no value
    double avg = 7 / 2;                    // বাগ ৩: পূর্ণসংখ্যার ভাগ (সতর্কবার্তা দেয় না!) || bug 3: integer division (no warning!)
    printf("avg = %.1f, %d\n", avg);       // বাগ ৪: %d-এর আর্গুমেন্ট নেই || bug 4: no argument for %d
    return 0;
}
