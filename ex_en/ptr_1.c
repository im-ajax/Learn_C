#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;                         // p holds the address of x

    printf("x  = %d\n", x);
    printf("*p = %d\n", *p);             // the value at that address
    printf("p == &x ? %d\n", p == &x);
    printf("sizeof p = %zu bytes\n", sizeof p);

    *p = 100;                            // change x through p
    printf("after *p = 100, x = %d\n", x);

    int y = 7;
    p = &y;                              // p now points at y
    *p += 1;
    printf("y = %d, x = %d\n", y, x);
    return 0;
}
