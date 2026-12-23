/*@tests
Pen 15.5 3
Notebook 120 2
Eraser 5.25 10
---
Rice 70 5
Oil 185.5 1
Salt 25 2
---
A 0.99 100
B 1000000 1
C 0 7
@*/
#include <stdio.h>

int main(void) {
    char name[11];
    double price, sum = 0;
    int qty, nq = 0;
    for (int i = 0; i < 3; i++) {                // তিনটি পণ্য || three items
        scanf("%10s %lf %d", name, &price, &qty);
        printf("%-10s%4d%10.2f\n", name, qty, price * qty);
        sum += price * qty;
        nq += qty;
    }
    printf("%-10s%4d%10.2f\n", "TOTAL", nq, sum);
    return 0;
}
