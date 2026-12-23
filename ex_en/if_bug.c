#include <stdio.h>

int main(void) {
    int x;
    scanf("%d", &x);
    if (x > 0);                       // stray ; : the if ends here!
        printf("positive?\n");        // always runs
    if (x = 10)                       // bug: should be ==
        printf("x is now %d\n", x);
    return 0;
}
