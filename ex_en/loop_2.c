#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    long long rev = 0;
    int digits = 0, sum = 0;
    while (n > 0) {
        int d = n % 10;           // the last digit
        sum += d;
        rev = rev * 10 + d;       // append to the reversed number
        digits++;
        n /= 10;                  // drop the last digit
    }
    printf("digits = %d, digit sum = %d, reversed = %lld\n", digits, sum, rev);
    return 0;
}
