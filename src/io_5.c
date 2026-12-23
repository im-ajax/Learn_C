//@in 10 20 x 30
#include <stdio.h>

int main(void) {
    int a = 0, b = 0, c = 0;
    int got = scanf("%d %d %d", &a, &b, &c);    // x সংখ্যা নয়, তাই থামে || x is not a number, so it stops
    printf("scanf read %d values: a=%d b=%d c=%d\n", got, a, b, c);
    return 0;
}
