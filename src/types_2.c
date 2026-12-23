//@warn
#include <stdio.h>
#include <limits.h>   // INT_MAX ইত্যাদি সীমা || limits such as INT_MAX

int main(void) {
    printf("INT_MAX   = %d\n", INT_MAX);
    printf("LLONG_MAX = %lld\n", LLONG_MAX);

    int a = 50000, b = 50000;
    int wrong = a * b;                    // overflow! int-এ ধরে না || overflow! does not fit in an int
    long long still_wrong = a * b;        // গুণ int-এ হয়েছে, তারপর long long-এ || multiplied in int, then widened
    long long right = (long long)a * b;   // আগে long long, তারপর গুণ || widen first, then multiply

    printf("int       : %d\n", wrong);
    printf("too late  : %lld\n", still_wrong);
    printf("long long : %lld\n", right);

    unsigned int u = 0;
    u = u - 1;                            // unsigned ঘুরে সর্বোচ্চে যায় || unsigned wraps to the maximum
    printf("0u - 1    = %u\n", u);
    return 0;
}
