/*@tests
35 40
---
0 50
---
100 100
---
1 3
---
999999 1000000
@*/
#include <stdio.h>

int main(void) {
    int got, full;
    scanf("%d %d", &got, &full);
    printf("%.2f%%\n", 100.0 * got / full);
    return 0;
}
