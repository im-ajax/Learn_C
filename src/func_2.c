#include <stdio.h>

void printLine(int n, char c);   // প্রোটোটাইপ: ওপরে ঘোষণা || prototype: declared on top
double average(int a, int b, int c);

int main(void) {
    printLine(20, '=');
    printf("Average: %.2f\n", average(70, 85, 91));
    printLine(20, '-');
    return 0;
}

void printLine(int n, char c) {  // void: কিছু ফেরত দেয় না || void: returns nothing
    for (int i = 0; i < n; i++) putchar(c);
    putchar('\n');
}

double average(int a, int b, int c) {
    return (a + b + c) / 3.0;
}
