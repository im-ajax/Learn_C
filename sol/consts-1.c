/*@tests
1
---
7
---
10000
@*/
#include <stdio.h>

#define PI 3.14159265358979

int main(void) {
    int r;
    scanf("%d", &r);
    printf("%.2f\n%.2f\n", 2 * PI * r, PI * r * r);
    return 0;
}
