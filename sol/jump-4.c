/*@tests
20
---
1
---
2
---
100
---
10000
@*/
#include <stdio.h>

int main(void) {
    int n, first = 1;
    scanf("%d", &n);
    for (int i = 2; i <= n; i++) {
        int ok = 1;
        for (int j = 2; j * j <= i; j++)
            if (i % j == 0) { ok = 0; break; }
        if (ok) { printf(first ? "%d" : " %d", i); first = 0; }
    }
    printf("\n");
    return 0;
}
