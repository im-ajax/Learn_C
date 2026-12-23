/*@tests
5
mango apple Banana cherry apple
---
1
solo
---
4
d c b a
@*/
#include <stdio.h>
#include <string.h>

char w[100][31];

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%30s", w[i]);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (strcmp(w[j], w[j + 1]) > 0) {
                char t[31];
                strcpy(t, w[j]); strcpy(w[j], w[j + 1]); strcpy(w[j + 1], t);
            }
    for (int i = 0; i < n; i++) printf("%s\n", w[i]);
    return 0;
}
