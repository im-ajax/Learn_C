/*@tests
2 3
1 2 3
4 5 6
---
1 1
-9
---
3 2
1000000 1000000
-1 0
5 5
@*/
#include <stdio.h>

long long m[100][100];

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%lld", &m[i][j]);
    for (int i = 0; i < r; i++) {
        long long s = 0;
        for (int j = 0; j < c; j++) s += m[i][j];
        printf(i ? " %lld" : "%lld", s);
    }
    printf("\n");
    for (int j = 0; j < c; j++) {
        long long s = 0;
        for (int i = 0; i < r; i++) s += m[i][j];
        printf(j ? " %lld" : "%lld", s);
    }
    printf("\n");
    return 0;
}
