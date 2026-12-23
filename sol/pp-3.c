/*@tests
4
1 2 3 4
---
1
-5
---
3
1000000000 1000000000 1000000000
@*/
#include <stdio.h>

int main(void) {
    int n;
    long long sum = 0, x;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%lld", &x);
        sum += x;
#ifdef DEBUG
        printf("partial %d: %lld\n", i, sum);
#endif
    }
    printf("%lld\n", sum);
    return 0;
}
