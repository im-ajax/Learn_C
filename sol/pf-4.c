/*@tests
6
pear fig apple kiwi banana date
---
1
x
---
4
bb aa b a
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char w[100][31];

int cmp(const void *x, const void *y) {
    const char *a = x, *b = y;
    size_t la = strlen(a), lb = strlen(b);
    if (la != lb) return la < lb ? -1 : 1;
    return strcmp(a, b);
}

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%30s", w[i]);
    qsort(w, n, sizeof w[0], cmp);
    for (int i = 0; i < n; i++) printf("%s\n", w[i]);
    return 0;
}
