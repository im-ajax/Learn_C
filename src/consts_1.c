#include <stdio.h>

#define PI 3.14159265           // ; নেই, = নেই || no ; and no =
#define VAT_RATE 0.15
#define SHOP_NAME "Cody's Corner"

int main(void) {
    double r = 3.0;
    printf("Circle area: %.2f\n", PI * r * r);

    double price = 200.0;
    printf("%s\n", SHOP_NAME);
    printf("Price %.2f + VAT %.2f = %.2f\n", price, price * VAT_RATE, price * (1 + VAT_RATE));
    return 0;
}
