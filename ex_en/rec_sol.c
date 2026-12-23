#include <stdio.h>

int sumTo(int n) { return n == 0 ? 0 : n + sumTo(n - 1); }

void countdown(int n) {
    if (n == 0) { printf("Go!\n"); return; }
    printf("%d ", n);
    countdown(n - 1);
}

int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }

int main(void) {
    printf("sumTo(10) = %d\n", sumTo(10));
    countdown(5);
    printf("gcd(84, 36) = %d\n", gcd(84, 36));
    return 0;
}
