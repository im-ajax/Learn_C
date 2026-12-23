/*@tests
5
2 15 17 1 97
---
3
1000000007 999999937 999999999
---
4
4 9 25 49
@*/
/*@gen
xs = [random.randint(1, 10**9) for _ in range(100)]
tests.append('100\n' + ' '.join(map(str, xs)))
@*/
#include <stdio.h>

int isPrime(long long n) {
    if (n < 2) return 0;
    for (long long i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main(void) {
    int t;
    scanf("%d", &t);
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf(isPrime(n) ? "YES\n" : "NO\n");
    }
    return 0;
}
