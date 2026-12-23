#include <stdio.h>
#include <limits.h>   // limits such as INT_MAX

int main(void) {
    printf("INT_MAX   = %d\n", INT_MAX);
    printf("LLONG_MAX = %lld\n", LLONG_MAX);

    int a = 50000, b = 50000;
    int wrong = a * b;                    // overflow! does not fit in an int
    long long still_wrong = a * b;        // multiplied in int, then widened
    long long right = (long long)a * b;   // widen first, then multiply

    printf("int       : %d\n", wrong);
    printf("too late  : %lld\n", still_wrong);
    printf("long long : %lld\n", right);

    unsigned int u = 0;
    u = u - 1;                            // unsigned wraps to the maximum
    printf("0u - 1    = %u\n", u);
    return 0;
}
