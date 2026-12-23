#include <stdio.h>

int main(void) {
    int x = 10;
    int a = x++;  printf("a = %d, x = %d\n", a, x);
    int b = x--;  printf("b = %d, x = %d\n", b, x);
    int c = ++x;  printf("c = %d, x = %d\n", c, x);
    int d = --x;  printf("d = %d, x = %d\n", d, x);
    return 0;
}
