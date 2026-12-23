#include <stdio.h>

int main(void) {
    int score = 40, total;
    if (score = 100)                       // bug 1: not ==
        printf("perfect!\n");
    printf("total = %d\n", total);         // bug 2: total has no value
    double avg = 7 / 2;                    // bug 3: integer division (no warning!)
    printf("avg = %.1f, %d\n", avg);       // bug 4: no argument for %d
    return 0;
}
