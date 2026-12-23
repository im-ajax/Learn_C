/*@tests
banana apple
---
cat car
---
Zoo apple
---
same same
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char a[51], b[51];
    scanf("%50s %50s", a, b);
    if (strcmp(a, b) <= 0) printf("%s %s\n", a, b);
    else printf("%s %s\n", b, a);
    return 0;
}
