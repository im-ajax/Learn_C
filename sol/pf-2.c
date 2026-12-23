/*@tests
square
4
1 -2 3 1000000000
---
double
3
5 -6 0
---
negate
2
-7 9
@*/
#include <stdio.h>
#include <string.h>

long long sq(long long x) { return x * x; }
long long dbl(long long x) { return 2 * x; }
long long neg(long long x) { return -x; }

void apply(long long *a, int n, long long (*f)(long long)) {
    for (int i = 0; i < n; i++) a[i] = f(a[i]);
}

int main(void) {
    char cmd[20];
    int n;
    long long a[1000];
    scanf("%19s %d", cmd, &n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long (*f)(long long) = strcmp(cmd, "square") == 0 ? sq : strcmp(cmd, "double") == 0 ? dbl : neg;
    apply(a, n, f);
    for (int i = 0; i < n; i++) printf(i ? " %lld" : "%lld", a[i]);
    printf("\n");
    return 0;
}
