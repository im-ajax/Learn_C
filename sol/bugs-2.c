/*@tests
Hello World From C
---
no capitals here!
---
ABC xyz [@] Z
---
-
@*/
#include <stdio.h>

int main(void) {
    char s[1100];
    int c = 0;
    if (fgets(s, sizeof s, stdin))
        for (int i = 0; s[i]; i++) if (s[i] >= 'A' && s[i] <= 'Z') c++;
    printf("%d\n", c);
    return 0;
}
