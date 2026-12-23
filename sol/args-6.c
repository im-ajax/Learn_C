/*@tests
rpn 3 4 + 2 *
---
rpn 5 1 2 + 4 * + 3 -
---
rpn 1 +
---
rpn 4 0 /
---
rpn 1 2
---
rpn -7 2 /
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char line[4096];
    long long st[200];
    int top = 0;
    if (!fgets(line, sizeof line, stdin)) return 0;
    char *w = strtok(line, " \t\r\n");
    while ((w = strtok(NULL, " \t\r\n")) != NULL) {
        if (strlen(w) == 1 && strchr("+-*/", w[0])) {
            if (top < 2) { printf("error\n"); return 0; }
            long long b = st[--top], a = st[--top], r;
            if (w[0] == '+') r = a + b;
            else if (w[0] == '-') r = a - b;
            else if (w[0] == '*') r = a * b;
            else { if (b == 0) { printf("error\n"); return 0; } r = a / b; }
            st[top++] = r;
        } else st[top++] = atoll(w);
    }
    if (top != 1) printf("error\n"); else printf("%lld\n", st[0]);
    return 0;
}
