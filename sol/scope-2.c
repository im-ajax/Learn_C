/*@tests
5
---
-7
---
0
---
100000000
@*/
#include <stdio.h>

int main(void) {
    int x;
    scanf("%d", &x);
    int outer = x;
    {
        int x = outer * 2;          // ভেতরের x বাইরেরটাকে ঢাকে || the inner x hides the outer one
        printf("%d\n", x);
    }
    printf("%d\n", x);
    return 0;
}
