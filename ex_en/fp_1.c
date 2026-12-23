#include <stdio.h>

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int main(void) {
    int (*op)(int, int);          // pointer to int(int, int)
    op = add;                     // a function name is its address
    printf("op(3, 4) = %d\n", op(3, 4));
    op = mul;                     // another function
    printf("op(3, 4) = %d\n", op(3, 4));
    return 0;
}
