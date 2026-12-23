/*@tests
5 2
1 2 3 4 5
---
4 0
9 8 7 6
---
3 1000000000
1 2 3
---
1 7
42
@*/
#include <stdio.h>

void reverse(int *l, int *r) {          // [l, r] উল্টো || reverse [l, r]
    while (l < r) { int t = *l; *l++ = *r; *r-- = t; }
}

int main(void) {
    int n, a[1000];
    long long k;
    scanf("%d %lld", &n, &k);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    k %= n;
    reverse(a, a + k - 1);
    reverse(a + k, a + n - 1);
    reverse(a, a + n - 1);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
