/*@tests
1 2 3 4 5 6 7 8
---
8 8 8 8 1 1 1 1
---
-1 0 1 0 -1 0 1 0
@*/
#include <stdio.h>

#define ARRAY_SIZE(a) (sizeof(a) / sizeof((a)[0]))
#define SWAP(t, x, y) do { t tmp_ = (x); (x) = (y); (y) = tmp_; } while (0)

int main(void) {
    int a[8];
    size_t n = ARRAY_SIZE(a);
    for (size_t i = 0; i < n; i++) scanf("%d", &a[i]);
    for (size_t i = 0; i < n / 2; i++) SWAP(int, a[i], a[n - 1 - i]);
    for (size_t i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
