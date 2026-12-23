//@err
#include <stdio.h>

int main(void) {
    const double PI = 3.14159;
    PI = 3.0;                  // const বদলানো যায় না || a const cannot be changed
    printf("%f\n", PI);
    return 0;
}
