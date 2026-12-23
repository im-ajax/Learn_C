/*@tests
3 7
---
-5 12
---
0 0
---
2147483647 -2147483648
@*/
#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    int tmp = a;                    // অস্থায়ী বাক্স || a temporary box
    a = b;
    b = tmp;
    printf("%d %d\n", a, b);
    return 0;
}
