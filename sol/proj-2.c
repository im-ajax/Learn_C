/*@tests
add 2 3
div 7 2
div 1 0
pow 2 10
mod 5 3
sub -4 6
mul 100000 100000
quit
---
pow 3 0
pow -2 63
quit
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char cmd[32];
    while (scanf("%31s", cmd) == 1) {
        if (strcmp(cmd, "quit") == 0) { printf("bye\n"); break; }
        long long a, b;
        if (scanf("%lld %lld", &a, &b) != 2) break;
        if (strcmp(cmd, "add") == 0) printf("%lld\n", a + b);
        else if (strcmp(cmd, "sub") == 0) printf("%lld\n", a - b);
        else if (strcmp(cmd, "mul") == 0) printf("%lld\n", a * b);
        else if (strcmp(cmd, "div") == 0) {
            if (b == 0) printf("error: division by zero\n"); else printf("%lld\n", a / b);
        } else if (strcmp(cmd, "pow") == 0) {
            long long r = 1;
            for (long long i = 0; i < b; i++) r *= a;
            printf("%lld\n", r);
        } else printf("unknown command\n");
    }
    return 0;
}
