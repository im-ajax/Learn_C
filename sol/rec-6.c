/*@tests
3
---
0
---
1
---
4
---
10
---
30
@*/
#include <stdio.h>

long long memo[31];
int done[31];

long long ways(int n) {
    if (n < 0) return 0;
    if (n == 0) return 1;
    if (done[n]) return memo[n];
    done[n] = 1;
    return memo[n] = ways(n - 1) + ways(n - 2) + ways(n - 3);
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%lld\n", ways(n));
    return 0;
}
