/*@tests
5
---
1
---
30
@*/
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long **t = malloc(n * sizeof *t);
    for (int i = 0; i < n; i++) {
        t[i] = malloc((i + 1) * sizeof *t[i]);
        t[i][0] = t[i][i] = 1;
        for (int j = 1; j < i; j++) t[i][j] = t[i - 1][j - 1] + t[i - 1][j];
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j <= i; j++) printf(j ? " %lld" : "%lld", t[i][j]);
        printf("\n");
    }
    for (int i = 0; i < n; i++) free(t[i]);
    free(t);
    return 0;
}
