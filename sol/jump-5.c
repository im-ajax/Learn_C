/*@tests
3
---
1
---
6
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int k = 1; k <= 2 * n - 1; k++) {
        int i = k <= n ? k : 2 * n - k;            // সারির "উচ্চতা" || the row's "height"
        for (int s = 0; s < n - i; s++) putchar(' ');
        for (int j = 0; j < 2 * i - 1; j++) putchar('*');
        putchar('\n');
    }
    return 0;
}
