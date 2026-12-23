#include <stdio.h>

int main(void) {
    printf("[%d]\n", 42);
    printf("[%6d]\n", 42);       // 6 wide, right-aligned
    printf("[%-6d]\n", 42);      // 6 wide, left-aligned
    printf("[%06d]\n", 42);      // zero-padded
    printf("[%.3f]\n", 3.14159); // 3 decimal places
    printf("[%8.2f]\n", 3.14159);

    // an aligned table
    printf("%-10s%6s%10s\n", "Item", "Qty", "Price");
    printf("%-10s%6d%10.2f\n", "Pen", 3, 15.5);
    printf("%-10s%6d%10.2f\n", "Notebook", 12, 120.0);
    return 0;
}
