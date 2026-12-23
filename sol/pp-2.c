/*@tests
7 3
---
-10 4
---
5 -5
@*/
#include <stdio.h>

#define SHOW(e) printf("%s = %d\n", #e, (e))

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    SHOW(a + b);
    SHOW(a - b);
    SHOW(a * b);
    SHOW(a % b);
    return 0;
}
