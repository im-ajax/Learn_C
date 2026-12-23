/*@tests
2.75
---
1.999
---
0
---
0.5
---
10000
---
3.01
@*/
#include <stdio.h>

int main(void) {
    double h;
    scanf("%lf", &h);
    int total = (int)(h * 60 + 0.5);      // আগে মোট মিনিট রাউন্ড || round the total minutes first
    printf("%d hours %d minutes\n", total / 60, total % 60);
    return 0;
}
