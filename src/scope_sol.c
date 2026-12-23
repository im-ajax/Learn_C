#include <stdio.h>

int served = 0;                  // গ্লোবাল || global

int nextTicket(void) {
    static int t = 100;
    served++;
    return ++t;
}

int main(void) {
    for (int i = 0; i < 5; i++)
        printf("ticket %d (served so far: %d)\n", nextTicket(), served);
    return 0;
}
