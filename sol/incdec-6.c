/*@tests
5 3
---
0 0
---
-4 10
---
1000000 -1000000
@*/
#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    int c = a++ + b--;
    int d = ++a - --b;
    printf("%d %d %d %d\n", a, b, c, d);
    return 0;
}
