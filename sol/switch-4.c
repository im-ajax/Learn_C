/*@tests
1 2023
---
2 2023
---
2 2024
---
2 1900
---
2 2000
---
4 2020
---
12 1999
---
9 5
@*/
#include <stdio.h>

int main(void) {
    int m, y;
    scanf("%d %d", &m, &y);
    int leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
    switch (m) {
        case 2: printf("%d\n", leap ? 29 : 28); break;
        case 4: case 6: case 9: case 11: printf("30\n"); break;
        default: printf("31\n");
    }
    return 0;
}
