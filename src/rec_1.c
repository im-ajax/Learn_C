#include <stdio.h>

long long fact(int n) {
    if (n <= 1) return 1;            // বেস কেস || base case
    return n * fact(n - 1);          // রিকার্সিভ কেস: ছোট সমস্যা || recursive case: a smaller problem
}

int digitSum(long long n) {
    if (n == 0) return 0;
    return n % 10 + digitSum(n / 10);
}

int main(void) {
    for (int i = 0; i <= 5; i++) printf("%d! = %lld\n", i, fact(i));
    printf("20! = %lld\n", fact(20));
    printf("digitSum(98765) = %d\n", digitSum(98765));
    return 0;
}
