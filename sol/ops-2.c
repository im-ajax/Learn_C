/*@tests
4721
---
7
---
0
---
1000000000
---
90
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n%d\n", n % 10, n / 10);
    return 0;
}
