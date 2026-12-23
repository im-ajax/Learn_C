/*@tests
2 3
---
1 1
---
-4 6
---
1000 -1000
---
0 0
@*/
#include <stdio.h>

#define SQUARE(x) ((x) * (x))
#define CUBE(x) ((x) * (x) * (x))

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    printf("%lld\n%lld\n", SQUARE(a + b), CUBE(a - b));
    return 0;
}
