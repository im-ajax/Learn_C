#include <stdio.h>

long long balance = 0;                    // global: seen by all, starts at 0

void deposit(long long x) {
    balance += x;
}

int withdraw(long long x) {
    if (x > balance) return 0;            // failed
    balance -= x;
    return 1;                             // success
}

int main(void) {
    deposit(500);
    deposit(250);
    if (!withdraw(1000)) printf("Not enough money for 1000\n");
    withdraw(300);
    printf("Balance: %lld\n", balance);
    return 0;
}
