//@in 1203
#include <stdio.h>

int isEven(int n) { return n % 2 == 0; }

long long factorial(int n) {
    long long f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    return f;
}

int countDigits(long long n) {
    int c = 0;
    do { c++; n /= 10; } while (n != 0);
    return c;
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("even? %d\n", isEven(n));
    printf("%d! = %lld\n", n % 21, factorial(n % 21));   // 20-এর বেশি হলে overflow || overflow above 20
    printf("digits: %d\n", countDigits(n));
    return 0;
}
