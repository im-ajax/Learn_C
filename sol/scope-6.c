/*@tests
3 1 4 1 5 9 2 6 0
---
-5 -3 -10 0
---
7 0
---
10 9 8 7 0
@*/
#include <stdio.h>

int best;

int update(int x) {
    static int seen = 0;
    if (!seen || x > best) {
        seen = 1;
        best = x;
        return 1;
    }
    return 0;
}

int main(void) {
    int x, records = 0;
    while (scanf("%d", &x) == 1 && x != 0) records += update(x);
    printf("%d %d\n", best, records);
    return 0;
}
