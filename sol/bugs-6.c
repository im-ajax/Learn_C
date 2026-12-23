/*@tests
10
push 5
push 7
size
get 1
get 2
get -1
pop
pop
pop
size
---
4
pop
get 0
push 1
get 0
@*/
/*@gen
import random
random.seed(86)
q = 40000
cmds = []
size = 0
for _ in range(q):
    r = random.random()
    if r < .996: cmds.append(f'push {random.randint(-10**9, 10**9)}'); size += 1
    elif r < .997: cmds.append('pop'); size = max(0, size - 1)
    elif r < .9995: cmds.append(f'get {random.randint(-2, size + 2)}')
    else: cmds.append('size')
tests.append(f'{q}\n' + '\n'.join(cmds) + '\n')
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int q;
    scanf("%d", &q);
    long long *v = NULL;
    size_t n = 0, cap = 0;
    char cmd[8];
    while (q-- && scanf("%7s", cmd) == 1) {
        if (strcmp(cmd, "push") == 0) {
            long long x;
            scanf("%lld", &x);
            if (n == cap) {
                size_t nc = cap ? cap * 2 : 4;
                long long *t = realloc(v, nc * sizeof *t);
                if (!t) { free(v); return 1; }
                v = t; cap = nc;
            }
            v[n++] = x;
        } else if (strcmp(cmd, "pop") == 0) {
            if (n == 0) printf("empty\n"); else printf("%lld\n", v[--n]);
        } else if (strcmp(cmd, "get") == 0) {
            long i;
            scanf("%ld", &i);
            if (i < 0 || (size_t)i >= n) printf("out of range\n"); else printf("%lld\n", v[i]);
        } else printf("%zu\n", n);
    }
    free(v);
    return 0;
}
