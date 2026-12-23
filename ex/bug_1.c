#include <stdio.h>

int main(void) {
    int score = 40, total;
    if (score = 100)                       // বাগ ১: == নয়
        printf("perfect!\n");
    printf("total = %d\n", total);         // বাগ ২: total-এ মান নেই
    double avg = 7 / 2;                    // বাগ ৩: পূর্ণসংখ্যার ভাগ (সতর্কবার্তা দেয় না!)
    printf("avg = %.1f, %d\n", avg);       // বাগ ৪: %d-এর আর্গুমেন্ট নেই
    return 0;
}
