//@in 3 8 1 9 4
#include <stdio.h>

int main(void) {
    int a, b, c, d, e, big = 0;
    scanf("%d %d %d %d %d", &a, &b, &c, &d, &e);
    // যে সংখ্যা ৫-এর বেশি তার জন্য big++ || big++ for every number above 5
    if (a > 5) big++;
    if (b > 5) big++;
    if (c > 5) big++;
    if (d > 5) big++;
    if (e > 5) big++;
    printf("%d numbers are greater than 5\n", big);
    return 0;
}
