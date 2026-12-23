/*@tests
878
---
0
---
1
---
1000000
---
689
---
4
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a = n / 500; n %= 500;
    int b = n / 100; n %= 100;
    int c = n / 50;  n %= 50;
    int d = n / 20;  n %= 20;
    int e = n / 10;  n %= 10;
    int f = n / 5;   n %= 5;
    int g = n / 2;   n %= 2;
    printf("%d %d %d %d %d %d %d %d\n", a, b, c, d, e, f, g, n);
    return 0;
}
