#include <stdio.h>

void swap(int a, int b) {        // a আর b হলো কপি || a and b are copies
    int t = a;
    a = b;
    b = t;
    printf("inside swap: a = %d, b = %d\n", a, b);
}

int main(void) {
    int x = 1, y = 2;
    swap(x, y);
    printf("in main:     x = %d, y = %d\n", x, y);   // বদলায়নি! || unchanged!
    return 0;
}
