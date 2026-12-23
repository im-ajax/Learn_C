/*@tests
Ayesha Rahman
---
A B
---
Mohammad Abdullah
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char a[51], b[51], full[110];
    scanf("%50s %50s", a, b);
    strcpy(full, a);
    strcat(full, " ");
    strcat(full, b);
    printf("%s\n%zu\n", full, strlen(full));
    return 0;
}
