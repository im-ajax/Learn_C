/*@tests
5
4 9 2 9 7
---
3
5 5 5
---
1
42
---
4
-1 -5 -3 -1
---
2
-2147483648 2147483647
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long first, second = 0;
    int haveSecond = 0;
    scanf("%lld", &first);
    for (int i = 1; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        if (x > first) { second = first; haveSecond = 1; first = x; }
        else if (x < first && (!haveSecond || x > second)) { second = x; haveSecond = 1; }
    }
    if (haveSecond) printf("%lld\n", second);
    else printf("None\n");
    return 0;
}
