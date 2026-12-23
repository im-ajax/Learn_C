/*@tests
2 3 2
1 2 3
4 5 6
7 8
9 10
11 12
---
1 1 1
5
-3
---
2 2 2
1 0
0 1
4 5
6 7
@*/
#include <stdio.h>

int A[50][50], B[50][50];

int main(void) {
    int n, m, p;
    scanf("%d %d %d", &n, &m, &p);
    for (int i = 0; i < n; i++) for (int k = 0; k < m; k++) scanf("%d", &A[i][k]);
    for (int k = 0; k < m; k++) for (int j = 0; j < p; j++) scanf("%d", &B[k][j]);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < p; j++) {
            long long s = 0;
            for (int k = 0; k < m; k++) s += (long long)A[i][k] * B[k][j];
            printf(j ? " %lld" : "%lld", s);
        }
        printf("\n");
    }
    return 0;
}
