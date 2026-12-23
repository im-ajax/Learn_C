//@in 15
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long odd = 0, fact = 1;
    for (int i = 1; i <= n; i += 2) odd += i;
    for (int i = 2; i <= n; i++) fact *= i;
    long long rev = 0;
    for (int m = n; m > 0; m /= 10) rev = rev * 10 + m % 10;
    printf("%lld\n%lld\n%lld\n", odd, fact, rev);
    return 0;
}
