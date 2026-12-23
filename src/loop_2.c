//@in 90210
#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    long long rev = 0;
    int digits = 0, sum = 0;
    while (n > 0) {
        int d = n % 10;           // শেষ অঙ্ক || the last digit
        sum += d;
        rev = rev * 10 + d;       // উল্টো সংখ্যায় যোগ || append to the reversed number
        digits++;
        n /= 10;                  // শেষ অঙ্ক বাদ || drop the last digit
    }
    printf("digits = %d, digit sum = %d, reversed = %lld\n", digits, sum, rev);
    return 0;
}
