/*@tests
4
---
0
---
-5
---
999999
@*/
#include <stdio.h>

int main(void) {
    int x;
    scanf("%d", &x);
    int y = 3 * x++;
    int z = 2 * ++x;
    printf("%d %d %d\n", y, z, x);
    return 0;
}
