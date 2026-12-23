#include <stdio.h>

int main(void) {
    int x = 10;
    printf("outer x = %d\n", x);
    {
        int x = 99;                       // a new x hides the outer one
        int y = 5;
        printf("inner x = %d, y = %d\n", x, y);
    }                                     // the inner x and y die here
    printf("outer x again = %d\n", x);
    // error: no y here
    for (int i = 0; i < 2; i++) {         // i exists only in the loop
        int t = i * 10;
        printf("loop: i = %d, t = %d\n", i, t);
    }
    return 0;
}
