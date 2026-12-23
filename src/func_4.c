//@in 84 36
#include <stdio.h>

int isPrime(int n) {             // মৌলিক হলে 1, নইলে 0 || 1 if prime, else 0
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

long long gcd(long long a, long long b) {   // ইউক্লিডের পদ্ধতি || Euclid's method
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

long long lcm(long long a, long long b) {
    return a / gcd(a, b) * b;    // আগে ভাগ: overflow কম || divide first: less overflow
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
