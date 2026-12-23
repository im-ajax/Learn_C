/*@tests
4
mango apple kiwi banana
---
1
solo
---
3
c b a
@*/
#include <stdio.h>
#include <string.h>

char names[100][31];

int main(void) {
    int n;
    char *p[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%30s", names[i]); p[i] = names[i]; }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (strcmp(p[j], p[j + 1]) > 0) { char *t = p[j]; p[j] = p[j + 1]; p[j + 1] = t; }
    for (int i = 0; i < n; i++) printf("%s\n", p[i]);
    printf("%s\n", names[0]);
    return 0;
}
