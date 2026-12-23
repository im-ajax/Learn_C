//@in 91
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int d;
    for (d = 2; d < n; d++) {
        if (n % d == 0) break;          // প্রথম ভাজক পেলেই থামো || stop at the first divisor
    }
    if (d < n) printf("%d = %d x %d\n", n, d, n / d);
    else printf("%d has no divisor between 2 and %d\n", n, n - 1);

    for (int i = 1; i <= 10; i++) {
        if (i % 3 == 0) continue;       // ৩-এর গুণিতক বাদ || skip multiples of 3
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
