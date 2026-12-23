/*@tests
12 / 5
---
7 + -3
---
6 * 7
---
5 - 9
---
17 % 4
---
3 / 0
---
3 % 0
---
-17 % 5
@*/
#include <stdio.h>

int main(void) {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);
    switch (op) {
        case '+': printf("%d\n", a + b); break;
        case '-': printf("%d\n", a - b); break;
        case '*': printf("%d\n", a * b); break;
        case '/':
            if (b == 0) printf("Error\n"); else printf("%d\n", a / b);
            break;
        case '%':
            if (b == 0) printf("Error\n"); else printf("%d\n", a % b);
            break;
    }
    return 0;
}
