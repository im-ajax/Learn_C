#include <stdio.h>

void divide(int a, int b, int *q, int *r) {   // two "output" parameters
    *q = a / b;
    *r = a % b;
}

int main(void) {
    int a, b, q, r;
    scanf("%d %d", &a, &b);
    divide(a, b, &q, &r);
    printf("%d = %d x %d + %d\n", a, b, q, r);
    return 0;
}
