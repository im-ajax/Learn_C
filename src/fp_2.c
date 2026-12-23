//@in 3
//@in 12 + 5
//@in 12 * 5
//@in 12 % 5
#include <stdio.h>

typedef int (*BinOp)(int, int);   // পড়া সহজ করতে typedef || typedef for readability

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }
int mod(int a, int b) { return a % b; }

int main(void) {
    const char symbols[] = "+-*%";
    BinOp table[] = {add, sub, mul, mod};   // ডিসপ্যাচ টেবিল || a dispatch table
    int q;
    scanf("%d", &q);
    while (q--) {
        int a, b;
        char c;
        scanf("%d %c %d", &a, &c, &b);
        for (int i = 0; i < 4; i++)
            if (symbols[i] == c) printf("%d %c %d = %d\n", a, c, b, table[i](a, b));
    }
    return 0;
}
