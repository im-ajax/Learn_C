#include <stdio.h>

int main(void) {
    int x = 10;
    x += 5;   printf("x += 5  -> %d\n", x);   // x = x + 5
    x -= 3;   printf("x -= 3  -> %d\n", x);
    x *= 2;   printf("x *= 2  -> %d\n", x);
    x /= 4;   printf("x /= 4  -> %d\n", x);   // পূর্ণসংখ্যার ভাগ || integer division
    x %= 4;   printf("x %%= 4  -> %d\n", x);

    int a, b;
    a = b = 7;                                // ডান থেকে বাঁয়ে || right to left
    printf("a = %d, b = %d\n", a, b);
    return 0;
}
