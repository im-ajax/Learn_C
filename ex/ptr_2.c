#include <stdio.h>

void swap(int *a, int *b) {          // ঠিকানা আসে
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int x = 3, y = 8;
    swap(&x, &y);                    // ঠিকানা পাঠানো
    printf("x = %d, y = %d\n", x, y);
    return 0;
}
