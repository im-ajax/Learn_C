#include <stdio.h>
#include <limits.h>   // INT_MAX ইত্যাদি সীমা

int main(void) {
    printf("INT_MAX   = %d\n", INT_MAX);
    printf("LLONG_MAX = %lld\n", LLONG_MAX);

    int a = 50000, b = 50000;
    int wrong = a * b;                    // overflow! int-এ ধরে না
    long long still_wrong = a * b;        // গুণ int-এ হয়েছে, তারপর long long-এ
    long long right = (long long)a * b;   // আগে long long, তারপর গুণ

    printf("int       : %d\n", wrong);
    printf("too late  : %lld\n", still_wrong);
    printf("long long : %lld\n", right);

    unsigned int u = 0;
    u = u - 1;                            // unsigned ঘুরে সর্বোচ্চে যায়
    printf("0u - 1    = %u\n", u);
    return 0;
}
