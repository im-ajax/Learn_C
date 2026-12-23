#include <stdio.h>

int main(void) {
    int marks[5] = {78, 91, 64, 85, 70};   // ৫টি ঘর: 0 থেকে 4
    printf("first = %d, last = %d\n", marks[0], marks[4]);

    marks[2] = 66;                         // একটা ঘর বদলানো
    for (int i = 0; i < 5; i++) {
        printf("marks[%d] = %d\n", i, marks[i]);
    }

    int zeros[6] = {0};                    // সব 0
    int n = sizeof marks / sizeof marks[0];
    printf("zeros[5] = %d, marks has %d elements\n", zeros[5], n);
    return 0;
}
