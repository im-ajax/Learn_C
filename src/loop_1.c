#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {        // শুরু; শর্ত; পরিবর্তন || init; condition; update
        printf("%d ", i);
    }
    printf("\n");

    int sum = 0;                          // অ্যাকুমুলেটর || the accumulator
    for (int i = 1; i <= 100; i++) {
        sum += i;
    }
    printf("1 + 2 + ... + 100 = %d\n", sum);

    for (int i = 10; i >= 0; i -= 2) {    // পেছনের দিকে, ২ করে || backwards, by 2
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
