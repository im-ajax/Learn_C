#include <stdio.h>
#include <limits.h>

int main(void) {
    printf("INT_MAX = %d\n", INT_MAX);
    long long big = (long long)INT_MAX + 1;    // কাস্ট আগে || cast first
    printf("INT_MAX + 1 = %lld\n", big);

    float f = 1.0f / 3;
    double d = 1.0 / 3;
    printf("float : %.15f\n", f);
    printf("double: %.15f\n", d);
    return 0;
}
