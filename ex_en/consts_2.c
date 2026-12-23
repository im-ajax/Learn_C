#include <stdio.h>

#define BAD_SQUARE(x)  x * x            // no parentheses: danger!
#define SQUARE(x)      ((x) * (x))      // safe
#define MAX(a, b)      ((a) > (b) ? (a) : (b))

int main(void) {
    printf("BAD_SQUARE(2 + 3) = %d\n", BAD_SQUARE(2 + 3));   // 2 + 3 * 2 + 3 = 11
    printf("SQUARE(2 + 3)     = %d\n", SQUARE(2 + 3));       // 25
    printf("MAX(7, 12)        = %d\n", MAX(7, 12));
    return 0;
}
