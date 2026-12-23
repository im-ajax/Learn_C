/*@tests
85
---
80
---
79
---
65
---
50
---
42
---
33
---
32
---
0
---
100
@*/
#include <stdio.h>

int main(void) {
    int m;
    scanf("%d", &m);
    if (m >= 80) printf("A+\n");
    else if (m >= 70) printf("A\n");
    else if (m >= 60) printf("A-\n");
    else if (m >= 50) printf("B\n");
    else if (m >= 40) printf("C\n");
    else if (m >= 33) printf("D\n");
    else printf("F\n");
    return 0;
}
