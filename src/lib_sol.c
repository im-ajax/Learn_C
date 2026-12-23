//@in 7 14 21 28 35 42
#include <stdio.h>
#include <stdlib.h>

int cmp(const void *a, const void *b) { int x = *(const int *)a, y = *(const int *)b; return (x > y) - (x < y); }

int main(void) {
    int pick[6], used[50] = {0};
    srand(42);
    for (int k = 0; k < 6; ) {
        int v = 1 + rand() % 49;
        if (!used[v]) { used[v] = 1; pick[k++] = v; }
    }
    qsort(pick, 6, sizeof pick[0], cmp);
    printf("draw:");
    for (int i = 0; i < 6; i++) printf(" %d", pick[i]);
    int hits = 0, x;
    for (int i = 0; i < 6 && scanf("%d", &x) == 1; i++)
        if (bsearch(&x, pick, 6, sizeof pick[0], cmp)) hits++;
    printf("\nyou matched %d\n", hits);
    return 0;
}
