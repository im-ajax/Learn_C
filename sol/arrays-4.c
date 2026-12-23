/*@tests
8
3 1 3 0 100 1 3 7
---
1
50
---
5
2 2 2 2 2
@*/
#include <stdio.h>

int main(void) {
    int n, cnt[101] = {0};
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        cnt[x]++;
    }
    for (int v = 0; v <= 100; v++)
        if (cnt[v]) printf("%d %d\n", v, cnt[v]);
    return 0;
}
