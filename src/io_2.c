//@in 7 5
//@in 2.5
#include <stdio.h>

int main(void) {
    int a, b;
    double rate;

    scanf("%d %d", &a, &b);   // & = "এর ঠিকানা" || & = "the address of"
    scanf("%lf", &rate);      // double পড়তে %lf || %lf reads a double

    printf("a + b = %d\n", a + b);
    printf("a * rate = %.2f\n", a * rate);
    return 0;
}
