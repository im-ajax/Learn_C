#include <stdio.h>

int main(void) {
    int a = 17, b = 5;
    printf("%d + %d = %d\n", a, b, a + b);
    printf("%d - %d = %d\n", a, b, a - b);
    printf("%d * %d = %d\n", a, b, a * b);
    printf("%d / %d = %d\n", a, b, a / b);      // ভাগফল, দশমিক নেই || the quotient, no fraction
    printf("%d %% %d = %d\n", a, b, a % b);     // ভাগশেষ || the remainder

    int n = 4721;
    printf("last digit of %d = %d\n", n, n % 10);
    printf("without it        = %d\n", n / 10);
    printf("%d is even? %d\n", n, n % 2 == 0);
    return 0;
}
