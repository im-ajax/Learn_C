/*@tests
2024
---
1900
---
2000
---
2023
---
4
---
100
---
400
---
99996
@*/
#include <stdio.h>

int main(void) {
    int y;
    scanf("%d", &y);
    printf("%d\n", (y % 4 == 0 && y % 100 != 0) || y % 400 == 0);
    return 0;
}
