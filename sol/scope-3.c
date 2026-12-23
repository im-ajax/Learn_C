/*@tests
5
D 500
W 200
W 400
D 100
W 400
---
2
W 10
D 10
---
3
D 1000000000
D 1000000000
W 1
@*/
#include <stdio.h>

long long balance = 0;

void deposit(long long x) { balance += x; }

int withdraw(long long x) {
    if (x > balance) return 0;
    balance -= x;
    return 1;
}

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        char c;
        long long x;
        scanf(" %c %lld", &c, &x);
        if (c == 'D') deposit(x);
        else if (!withdraw(x)) printf("Insufficient\n");
    }
    printf("%lld\n", balance);
    return 0;
}
