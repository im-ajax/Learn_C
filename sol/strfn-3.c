/*@tests
banana bandana
an
---
aaaa
aa
---
hello world
xyz
---
abababab
aba
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char t[1100], p[1100];
    if (!fgets(t, sizeof t, stdin)) t[0] = '\0';
    if (!fgets(p, sizeof p, stdin)) p[0] = '\0';
    t[strcspn(t, "\n")] = '\0';
    p[strcspn(p, "\n")] = '\0';
    int cnt = 0;
    for (char *q = t; (q = strstr(q, p)) != NULL; q++) cnt++;
    printf("%d\n", cnt);
    return 0;
}
