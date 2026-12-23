#include <stdio.h>

long long power(long long a, long long b) {
    if (b == 0) return 1;
    long long half = power(a, b / 2);     // সমস্যা অর্ধেক || half the problem
    if (b % 2 == 0) return half * half;
    return half * half * a;
}

void printBinary(int n) {
    if (n > 1) printBinary(n / 2);        // আগে বাকি অংশ || the rest first
    printf("%d", n % 2);                  // তারপর শেষ বিট || then the last bit
}

int main(void) {
    printf("2^10 = %lld\n", power(2, 10));
    printf("3^20 = %lld\n", power(3, 20));
    printf("13 in binary: ");
    printBinary(13);
    printf("\n");
    return 0;
}
