/*@tests
c
---
a
---
z
---
m
@*/
#include <stdio.h>

int main(void) {
    char c;
    scanf(" %c", &c);
    printf("%c %d\n", c - 'a' + 'A', c - 'a' + 1);
    return 0;
}
