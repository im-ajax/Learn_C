/*@tests
28 2 2023
---
28 2 2024
---
29 2 2024
---
31 12 1999
---
30 4 2025
---
15 6 2025
---
31 1 2000
---
28 2 1900
@*/
#include <stdio.h>

int main(void) {
    int d, m, y;
    scanf("%d %d %d", &d, &m, &y);
    int leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
    int dim;
    switch (m) {
        case 2: dim = leap ? 29 : 28; break;
        case 4: case 6: case 9: case 11: dim = 30; break;
        default: dim = 31;
    }
    d++;
    if (d > dim) { d = 1; m++; }
    if (m > 12) { m = 1; y++; }
    printf("%d %d %d\n", d, m, y);
    return 0;
}
