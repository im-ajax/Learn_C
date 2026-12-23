/*@tests
11
add 20 Dune
add 5 Hobbit
add 20 Other
borrow 5 rina
borrow 5 sumon
borrow 7 x
return 20
list
return 5
return 9
list
---
3
return 1
add 1 Atlas
list
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Book { int id; char title[64], who[64]; };
static struct Book bk[2005];
static int n = 0;

int find(int id) { for (int i = 0; i < n; i++) if (bk[i].id == id) return i; return -1; }
int cmp(const void *a, const void *b) { int x = ((const struct Book *)a)->id, y = ((const struct Book *)b)->id; return (x > y) - (x < y); }

int main(void) {
    int q;
    scanf("%d", &q);
    char cmd[16];
    while (q-- && scanf("%15s", cmd) == 1) {
        int id, i;
        if (strcmp(cmd, "list") == 0) {
            qsort(bk, n, sizeof bk[0], cmp);
            for (int k = 0; k < n; k++) printf("%d %s %s\n", bk[k].id, bk[k].title, bk[k].who[0] ? bk[k].who : "available");
            continue;
        }
        scanf("%d", &id);
        i = find(id);
        if (strcmp(cmd, "add") == 0) {
            char t[64];
            scanf("%63s", t);
            if (i >= 0) { printf("exists\n"); continue; }
            bk[n].id = id; strcpy(bk[n].title, t); bk[n].who[0] = '\0'; n++;
        } else if (strcmp(cmd, "borrow") == 0) {
            char w[64];
            scanf("%63s", w);
            if (i < 0) printf("no such book\n");
            else if (bk[i].who[0]) printf("already borrowed by %s\n", bk[i].who);
            else { strcpy(bk[i].who, w); printf("ok\n"); }
        } else {
            if (i < 0) printf("no such book\n");
            else if (!bk[i].who[0]) printf("not borrowed\n");
            else { bk[i].who[0] = '\0'; printf("ok\n"); }
        }
    }
    return 0;
}
