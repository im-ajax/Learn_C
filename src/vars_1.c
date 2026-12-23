#include <stdio.h>

int main(void) {
    int age = 20;             // পূর্ণসংখ্যা || a whole number
    double price = 99.5;      // দশমিক সংখ্যা || a decimal number
    char grade = 'A';         // একটা অক্ষর (সিঙ্গেল কোটে) || one character (in single quotes)

    printf("Age: %d\n", age);
    printf("Price: %.2f\n", price);
    printf("Grade: %c\n", grade);
    printf("In one line: %d, %.1f, %c\n", age, price, grade);
    return 0;
}
