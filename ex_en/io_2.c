#include <stdio.h>

int main(void) {
    int a, b;
    double rate;

    scanf("%d %d", &a, &b);   // & = "the address of"
    scanf("%lf", &rate);      // %lf reads a double

    printf("a + b = %d\n", a + b);
    printf("a * rate = %.2f\n", a * rate);
    return 0;
}
