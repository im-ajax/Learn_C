//@in Notebook 45.5 3
#include <stdio.h>

int main(void) {
    char name[50];
    double price;
    int qty;
    scanf("%49s %lf %d", name, &price, &qty);
    printf("%-12s%10s%6s%12s\n", "Item", "Price", "Qty", "Total");
    printf("%-12s%10.2f%6d%12.2f\n", name, price, qty, price * qty);
    return 0;
}
