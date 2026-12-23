/*@tests
3 9 -2
---
5 5 5
---
-100 0 100
---
7 3 5
@*/
#include <stdio.h>

#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define MIN(a, b) ((a) < (b) ? (a) : (b))

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%d %d\n", MAX(MAX(a, b), c), MIN(MIN(a, b), c));
    return 0;
}
