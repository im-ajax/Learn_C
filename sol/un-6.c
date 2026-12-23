/*@tests
6
grant READ
grant EXEC
check WRITE
check READ
revoke EXEC
check EXEC
---
2
check READ
grant WRITE
---
4
grant READ
grant WRITE
grant EXEC
revoke READ
@*/
#include <stdio.h>
#include <string.h>

enum { READ = 4, WRITE = 2, EXEC = 1 };

int bitOf(const char *s) { return strcmp(s, "READ") == 0 ? READ : strcmp(s, "WRITE") == 0 ? WRITE : EXEC; }

int main(void) {
    int q, perm = 0;
    scanf("%d", &q);
    while (q--) {
        char cmd[10], what[10];
        scanf("%9s %9s", cmd, what);
        int b = bitOf(what);
        if (strcmp(cmd, "grant") == 0) perm |= b;
        else if (strcmp(cmd, "revoke") == 0) perm &= ~b;
        else printf((perm & b) ? "yes\n" : "no\n");
    }
    printf("%c%c%c\n", perm & READ ? 'r' : '-', perm & WRITE ? 'w' : '-', perm & EXEC ? 'x' : '-');
    return 0;
}
