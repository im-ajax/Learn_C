/*@tests
5 2 9
---
-1 -1 -1
---
7 -3 0
---
-2147483648 2147483647 0
@*/
#include <stdio.h>

void minmax(int a, int b, int c, int *mn, int *mx) {
    *mn = a; *mx = a;
    if (b < *mn) *mn = b;
    if (c < *mn) *mn = c;
    if (b > *mx) *mx = b;
    if (c > *mx) *mx = c;
}

int main(void) {
    int a, b, c, mn, mx;
    scanf("%d %d %d", &a, &b, &c);
    minmax(a, b, c, &mn, &mx);
    printf("%d %d\n", mn, mx);
    return 0;
}
