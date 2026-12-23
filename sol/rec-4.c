/*@tests
13
---
0
---
1
---
1024
---
1000000000000000000
@*/
#include <stdio.h>

void printBin(long long n) {
    if (n > 1) printBin(n / 2);
    putchar('0' + n % 2);
}

int main(void) {
    long long n;
    scanf("%lld", &n);
    printBin(n);
    putchar('\n');
    return 0;
}
