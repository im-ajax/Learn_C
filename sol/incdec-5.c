/*@tests
9998 5
---
0 -1
---
1234 0
---
5000 -1000000000
---
9999 1000000000
---
7 -7
@*/
#include <stdio.h>

int main(void) {
    long long v, k;
    scanf("%lld %lld", &v, &k);
    long long r = ((v + k) % 10000 + 10000) % 10000;   // ঋণাত্মকও ঠিক || works for negatives too
    printf("%04lld\n", r);
    return 0;
}
