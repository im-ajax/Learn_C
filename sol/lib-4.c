/*@tests
42 10
---
1 6
---
2026 1000000
@*/
#include <stdio.h>

static long long state;
int myrand(void) { state = (state * 1103515245 + 12345) % 2147483648LL; return (int)(state / 65536 % 32768); }

int main(void) {
    long long s;
    int n, c[7] = {0};
    scanf("%lld %d", &s, &n);
    state = s;
    for (int i = 0; i < n; i++) c[1 + myrand() % 6]++;
    printf("%d %d %d %d %d %d\n", c[1], c[2], c[3], c[4], c[5], c[6]);
    return 0;
}
