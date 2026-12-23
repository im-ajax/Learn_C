/*@tests
5
Rahim 78
Ayesha 92
Karim 85
Nila 92
Arif 78
---
1
Solo 50
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { char name[31]; int marks; } Student;

int cmp(const void *x, const void *y) {
    const Student *a = x, *b = y;
    if (a->marks != b->marks) return b->marks - a->marks;
    return strcmp(a->name, b->name);
}

int main(void) {
    int n;
    Student s[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%30s %d", s[i].name, &s[i].marks);
    qsort(s, n, sizeof s[0], cmp);
    for (int i = 0; i < n; i++) printf("%d %s %d\n", i + 1, s[i].name, s[i].marks);
    return 0;
}
