#include <stdio.h>

int main(void) {
    printf("[%d]\n", 42);
    printf("[%6d]\n", 42);       // ৬ ঘর, ডানে
    printf("[%-6d]\n", 42);      // ৬ ঘর, বাঁয়ে
    printf("[%06d]\n", 42);      // ০ দিয়ে ভরাট
    printf("[%.3f]\n", 3.14159); // ৩ ঘর দশমিক
    printf("[%8.2f]\n", 3.14159);

    // সারিবদ্ধ টেবিল
    printf("%-10s%6s%10s\n", "Item", "Qty", "Price");
    printf("%-10s%6d%10.2f\n", "Pen", 3, 15.5);
    printf("%-10s%6d%10.2f\n", "Notebook", 12, 120.0);
    return 0;
}
