/*@tests
3725
---
59
---
0
---
86399
---
1000000000
---
3600
@*/
#include <stdio.h>

int main(void) {
    int s;
    scanf("%d", &s);
    int h = s / 3600;
    int rest = s % 3600;
    printf("%d %d %d\n", h, rest / 60, rest % 60);
    return 0;
}
