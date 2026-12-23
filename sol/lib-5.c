/*@tests
4
apple aple
book boi
cat biral
book kitab
5
book
cat
dog
apple
boo
---
1
x y
1
y
@*/
/*@gen
import random, string
random.seed(95)
def w(): return ''.join(random.choice('abcde') for _ in range(random.randint(1, 6)))
n = 40000
pairs = [f'{w()} {w()}' for _ in range(n)]
q = 1500
qs = [w() for _ in range(q)]
tests.append(f'{n}\n' + '\n'.join(pairs) + f'\n{q}\n' + '\n'.join(qs) + '\n')
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct E { char w[24], m[24]; int idx; };
static struct E e[100005];

int byWord(const void *a, const void *b) {
    const struct E *p = a, *q = b;
    int c = strcmp(p->w, q->w);
    return c ? c : q->idx - p->idx;                 // later first
}
int key(const void *k, const void *b) { return strcmp((const char *)k, ((const struct E *)b)->w); }

int main(void) {
    int n, q;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%23s %23s", e[i].w, e[i].m); e[i].idx = i; }
    qsort(e, n, sizeof e[0], byWord);
    int k = 0;
    for (int i = 0; i < n; i++) if (k == 0 || strcmp(e[i].w, e[k - 1].w)) e[k++] = e[i];
    scanf("%d", &q);
    char w[24];
    while (q-- && scanf("%23s", w) == 1) {
        struct E *f = bsearch(w, e, k, sizeof e[0], key);
        printf("%s\n", f ? f->m : "?");
    }
    return 0;
}
