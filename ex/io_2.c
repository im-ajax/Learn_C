#include <stdio.h>

int main(void) {
    int a, b;
    double rate;

    scanf("%d %d", &a, &b);   // & = "এর ঠিকানা"
    scanf("%lf", &rate);      // double পড়তে %lf

    printf("a + b = %d\n", a + b);
    printf("a * rate = %.2f\n", a * rate);
    return 0;
}
