/*@tests
8
2 3 4 9 -5 0 16 17
---
3
-1 -4 -9
---
1
1
@*/
#include <stdio.h>

int isEvenP(int x) { return x % 2 == 0; }
int isPositiveP(int x) { return x > 0; }
int isPrimeP(int x) {
    if (x < 2) return 0;
    for (int d = 2; d * d <= x; d++) if (x % d == 0) return 0;
    return 1;
}
int isSquareP(int x) {
    if (x < 0) return 0;
    int r = 0;
    while ((long long)(r + 1) * (r + 1) <= x) r++;
    return r * r == x;
}

int countIf(const int *a, int n, int (*pred)(int)) {
    int c = 0;
    for (int i = 0; i < n; i++) c += pred(a[i]) != 0;
    return c;
}

int main(void) {
    int n, a[1000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int (*preds[4])(int) = {isEvenP, isPositiveP, isPrimeP, isSquareP};
    for (int k = 0; k < 4; k++) printf(k ? " %d" : "%d", countIf(a, n, preds[k]));
    printf("\n");
    return 0;
}
