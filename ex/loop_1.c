#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {        // শুরু; শর্ত; পরিবর্তন
        printf("%d ", i);
    }
    printf("\n");

    int sum = 0;                          // অ্যাকুমুলেটর
    for (int i = 1; i <= 100; i++) {
        sum += i;
    }
    printf("1 + 2 + ... + 100 = %d\n", sum);

    for (int i = 10; i >= 0; i -= 2) {    // পেছনের দিকে, ২ করে
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
