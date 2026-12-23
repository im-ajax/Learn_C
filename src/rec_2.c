#include <stdio.h>

long long calls = 0;                 // কতবার ডাকা হলো || how many calls

long long fib(int n) {
    calls++;
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);  // দুটো শাখা: একই মান বারবার || two branches: the same values again and again
}

long long memo[100];                 // গ্লোবাল, তাই সব 0 || global, so all 0

long long fibFast(int n) {
    if (n < 2) return n;
    if (memo[n] != 0) return memo[n];          // আগে হিসাব করা থাকলে || already computed
    return memo[n] = fibFast(n - 1) + fibFast(n - 2);
}

int main(void) {
    for (int n = 10; n <= 30; n += 10) {
        calls = 0;
        long long f = fib(n);
        printf("fib(%d) = %lld using %lld calls\n", n, f, calls);
    }
    printf("fibFast(90) = %lld\n", fibFast(90));
    return 0;
}
