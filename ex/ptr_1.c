#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;                         // p-তে x-এর ঠিকানা

    printf("x  = %d\n", x);
    printf("*p = %d\n", *p);             // ঠিকানায় গিয়ে মান
    printf("p == &x ? %d\n", p == &x);
    printf("sizeof p = %zu bytes\n", sizeof p);

    *p = 100;                            // p দিয়ে x বদলানো
    printf("after *p = 100, x = %d\n", x);

    int y = 7;
    p = &y;                              // p এখন y-কে দেখায়
    *p += 1;
    printf("y = %d, x = %d\n", y, x);
    return 0;
}
