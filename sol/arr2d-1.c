/*@tests
2 3
1 2 3
4 5 6
---
1 1
7
---
3 1
1
2
3
@*/
#include <stdio.h>

int m[100][100];

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &m[i][j]);
    for (int j = 0; j < c; j++) {
        for (int i = 0; i < r; i++) printf(i ? " %d" : "%d", m[i][j]);
        printf("\n");
    }
    return 0;
}
