/*@tests
3 4
---
1 1
---
1000000000 1000000000
@*/
#include <stdio.h>

typedef struct { long long w, h; } Rect;

long long area(Rect r) { return r.w * r.h; }
long long perimeter(Rect r) { return 2 * (r.w + r.h); }

int main(void) {
    Rect r;
    scanf("%lld %lld", &r.w, &r.h);
    printf("%lld %lld\n", area(r), perimeter(r));
    return 0;
}
