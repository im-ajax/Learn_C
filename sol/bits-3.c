/*@tests
5
3
-r
+w
^x
---
0
4
+r
+w
+x
^w
---
7
2
-r
-r
@*/
#include <stdio.h>

int main(void) {
    int p, q;
    scanf("%d %d", &p, &q);
    while (q--) {
        char op, c;
        scanf(" %c%c", &op, &c);
        int b = c == 'r' ? 4 : c == 'w' ? 2 : 1;
        if (op == '+') p |= b;
        else if (op == '-') p &= ~b;
        else p ^= b;
    }
    printf("%d %c%c%c\n", p, p & 4 ? 'r' : '-', p & 2 ? 'w' : '-', p & 1 ? 'x' : '-');
    return 0;
}
