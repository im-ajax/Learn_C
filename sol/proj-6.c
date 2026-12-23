/*@tests
10
type hello
type world
print
delete 3
print
undo
print
undo
undo
print
---
6
undo
print
type abc
delete 10
print
undo
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char text[200005];
static int len = 0;
struct Op { int type, count; char *removed; };   // type 0: added count chars; 1: deleted (removed holds them)
static struct Op st[10005];
static int top = 0;

int main(void) {
    int q;
    scanf("%d", &q);
    char cmd[16], w[100005];
    while (q-- && scanf("%15s", cmd) == 1) {
        if (strcmp(cmd, "type") == 0) {
            scanf("%100004s", w);
            int add = (len ? 1 : 0) + (int)strlen(w);
            if (len) text[len++] = ' ';
            memcpy(text + len, w, strlen(w)); len += strlen(w);
            st[top++] = (struct Op){0, add, NULL};
        } else if (strcmp(cmd, "delete") == 0) {
            int k;
            scanf("%d", &k);
            if (k > len) k = len;
            char *r = malloc(k + 1);
            memcpy(r, text + len - k, k);
            len -= k;
            st[top++] = (struct Op){1, k, r};
        } else if (strcmp(cmd, "undo") == 0) {
            if (!top) continue;
            struct Op o = st[--top];
            if (o.type == 0) len -= o.count;
            else { memcpy(text + len, o.removed, o.count); len += o.count; free(o.removed); }
        } else {
            text[len] = '\0';
            printf("%s\n", len ? text : "(empty)");
        }
    }
    while (top) { if (st[--top].removed) free(st[top].removed); }
    return 0;
}
