#include <stdio.h>

int main(void) {
    int a = 10, b = 25;       // two declarations at once
    int total;                // no value yet

    total = a + b;            // compute the right side, store on the left
    printf("total = %d\n", total);

    total = total * 2;        // the new value uses the old one
    printf("doubled = %d\n", total);

    // swapping needs a third box
    int tmp = a;
    a = b;
    b = tmp;
    printf("after swap: a = %d, b = %d\n", a, b);
    return 0;
}
