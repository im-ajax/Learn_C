/*@tests
5/3/2024
---
25/12/987
---
1/1/1
---
31/10/2025
@*/
#include <stdio.h>

int main(void) {
    int d, m, y;
    scanf("%d/%d/%d", &d, &m, &y);
    printf("%04d-%02d-%02d\n", y, m, d);
    return 0;
}
