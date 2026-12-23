//@in 15 / 4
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
            if (b == 0) printf("Error: divide by zero\n");
            else printf("%d (remainder %d)\n", a / b, a % b);
            break;
        default: printf("Unknown operator %c\n", op);
    }
    return 0;
}
