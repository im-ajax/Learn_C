/*@tests
3 4
1 2 3 4
5 6 7 8
9 10 11 12
---
1 1
5
---
4 1
1
2
3
4
---
2 3
1 2 3
4 5 6
@*/
#include <stdio.h>

int a[100][100];

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) scanf("%d", &a[i][j]);
    int top = 0, bot = r - 1, lf = 0, rt = c - 1, cnt = 0, tot = r * c;
    while (cnt < tot) {
        for (int j = lf; j <= rt && cnt < tot; j++) printf(cnt++ ? " %d" : "%d", a[top][j]);
        top++;
        for (int i = top; i <= bot && cnt < tot; i++) printf(" %d", a[i][rt]), cnt++;
        rt--;
        for (int j = rt; j >= lf && cnt < tot; j--) printf(" %d", a[bot][j]), cnt++;
        bot--;
        for (int i = bot; i >= top && cnt < tot; i--) printf(" %d", a[i][lf]), cnt++;
        lf++;
    }
    printf("\n");
    return 0;
}
