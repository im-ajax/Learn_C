#include <stdio.h>

int main(void) {
    int x = 5;
    x++;                       // x = 6
    printf("after x++: %d\n", x);
    ++x;                       // x = 7: একা থাকলে দুটো একই || on their own, both are the same
    printf("after ++x: %d\n", x);
    x--;
    printf("after x--: %d\n", x);
    --x;
    printf("after --x: %d\n", x);
    return 0;
}
