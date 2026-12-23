/*@tests
23:59:55 10
---
00:00:00 0
---
12:30:45 86400
---
10:00:00 1000000000000
---
05:06:07 3600
@*/
#include <stdio.h>

struct Time { int h, m, s; };

int main(void) {
    struct Time t;
    long long d;
    scanf("%d:%d:%d %lld", &t.h, &t.m, &t.s, &d);
    long long total = t.h * 3600LL + t.m * 60 + t.s + d;
    long long days = total / 86400;
    total %= 86400;
    t.h = total / 3600; t.m = total % 3600 / 60; t.s = total % 60;
    printf("%02d:%02d:%02d +%lld\n", t.h, t.m, t.s, days);
    return 0;
}
