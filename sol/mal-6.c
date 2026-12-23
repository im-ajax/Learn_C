/*@tests
8
push 5
push 9
top
pop
size
pop
pop
top
---
3
size
push -7
top
@*/
/*@gen
ops = []
for _ in range(3000):
    r = random.random()
    ops.append('push %d' % random.randint(-10**9, 10**9) if r < 0.6 else ('pop' if r < 0.8 else ('top' if r < 0.9 else 'size')))
tests.append(str(len(ops)) + '\n' + '\n'.join(ops))
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int q, cap = 4, n = 0;
    long long *st = malloc(cap * sizeof *st);
    if (!st) return 1;
    scanf("%d", &q);
    while (q--) {
        char cmd[8];
        scanf("%7s", cmd);
        if (strcmp(cmd, "push") == 0) {
            long long x;
            scanf("%lld", &x);
            if (n == cap) {
                cap *= 2;
                long long *t = realloc(st, cap * sizeof *st);
                if (!t) { free(st); return 1; }
                st = t;
            }
            st[n++] = x;
        } else if (strcmp(cmd, "pop") == 0) {
            if (n == 0) printf("EMPTY\n"); else printf("%lld\n", st[--n]);
        } else if (strcmp(cmd, "top") == 0) {
            if (n == 0) printf("EMPTY\n"); else printf("%lld\n", st[n - 1]);
        } else {
            printf("%d\n", n);
        }
    }
    free(st);
    return 0;
}
