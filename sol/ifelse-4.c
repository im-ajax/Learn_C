/*@tests
3 4 5
---
2 2 2
---
5 5 8
---
1 2 3
---
1 1 5
---
8 5 5
---
1000000000 1000000000 1000000000
---
5 8 5
@*/
#include <stdio.h>

int main(void) {
    long long a, b, c;
    scanf("%lld %lld %lld", &a, &b, &c);
    if (a + b <= c || a + c <= b || b + c <= a) printf("Invalid\n");
    else if (a == b && b == c) printf("Equilateral\n");
    else if (a == b || b == c || a == c) printf("Isosceles\n");
    else printf("Scalene\n");
    return 0;
}
