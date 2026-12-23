/*@tests
07:45
---
00:00
---
23:59
---
12:05
@*/
#include <stdio.h>

int main(void) {
    int h, m;
    scanf("%d:%d", &h, &m);
    printf("%d\n", h * 60 + m);
    return 0;
}
