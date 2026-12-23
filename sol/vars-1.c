/*@tests
3 4
---
-10 25
---
1000000000 1000000000
---
-1000000000 -1000000000
---
0 0
@*/
/*@gen
for _ in range(5): tests.append('%d %d' % (random.randint(-10**9, 10**9), random.randint(-10**9, 10**9)))
@*/
#include <stdio.h>

int main(void) {
    long long a, b;                 // 2×10^9 int-এ ধরে না || 2×10^9 does not fit in an int
    scanf("%lld %lld", &a, &b);
    printf("%lld\n", a + b);
    return 0;
}
