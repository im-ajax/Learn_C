/*@tests
4 6
---
1 1
---
1000000 1000000
---
123456 7
@*/
#include <stdio.h>

int main(void) {
    long long w, h;                 // ক্ষেত্রফল 10^12 পর্যন্ত || the area can reach 10^12
    scanf("%lld %lld", &w, &h);
    printf("%lld\n%lld\n", w * h, 2 * (w + h));
    return 0;
}
