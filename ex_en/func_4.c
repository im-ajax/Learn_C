#include <stdio.h>

int isPrime(int n) {             // 1 if prime, else 0
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

long long gcd(long long a, long long b) {   // Euclid's method
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

long long lcm(long long a, long long b) {
    return a / gcd(a, b) * b;    // divide first: less overflow
}

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    printf("gcd = %lld, lcm = %lld\n", gcd(a, b), lcm(a, b));
    printf("primes below 30:");
    for (int i = 1; i < 30; i++)
        if (isPrime(i)) printf(" %d", i);
    printf("\n");
    return 0;
}
