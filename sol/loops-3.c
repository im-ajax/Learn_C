/*@tests
5
---
0
---
1
---
20
---
13
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    printf("%lld\n", f);
    return 0;
}
