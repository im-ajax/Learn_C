/*@tests
5
Rahim 78
Ayesha 92
Karim 78
Nila 85
Bina 78
---
3
c 50
b 50
a 50
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct S { char name[32]; int m; };
static struct S s[10005];
int cmp(const void *a, const void *b) {
    const struct S *p = a, *q = b;
    if (p->m != q->m) return (q->m > p->m) - (q->m < p->m);
    return strcmp(p->name, q->name);
}

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%31s %d", s[i].name, &s[i].m);
    qsort(s, n, sizeof s[0], cmp);
    for (int i = 0, r = 1; i < n; i++) {
        if (i && s[i].m != s[i - 1].m) r = i + 1;
        printf("%d %s %d\n", r, s[i].name, s[i].m);
    }
    return 0;
}
