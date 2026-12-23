#include <stdio.h>

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int main(void) {
    int (*op)(int, int);          // দুটো int নেয়, int দেয় এমন ফাংশনের পয়েন্টার || pointer to int(int, int)
    op = add;                     // ফাংশনের নামই ঠিকানা || a function name is its address
    printf("op(3, 4) = %d\n", op(3, 4));
    op = mul;                     // অন্য ফাংশন || another function
    printf("op(3, 4) = %d\n", op(3, 4));
    return 0;
}
