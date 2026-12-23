/*@tests
4
---
7
---
-3
---
0
---
-10
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) printf("Even\n");      // ঋণাত্মকেও ঠিক || correct for negatives too
    else printf("Odd\n");
    return 0;
}
