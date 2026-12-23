/*@tests
7 * 6
---
10 - 25
---
17 / 5
---
-8 + 3
---
-17 / 5
@*/
#include <stdio.h>

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }
int idiv(int a, int b) { return a / b; }

int main(void) {
    int (*ops[4])(int, int) = {add, sub, mul, idiv};
    const char *sym = "+-*/";
    int a, b;
    char c;
    scanf("%d %c %d", &a, &c, &b);
    for (int i = 0; i < 4; i++)
        if (sym[i] == c) printf("%d\n", ops[i](a, b));
    return 0;
}
