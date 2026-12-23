/*@tests
1 2 3 1
---
1 2 3 2
---
1 2 3 3
---
5 6 7 0
---
10 20 30 1000000000000000000
@*/
#include <stdio.h>

void rotate(int *a, int *b, int *c) {
    int t = *c;          // a → b → c → a
    *c = *b;
    *b = *a;
    *a = t;
}

int main(void) {
    int a, b, c;
    long long k;
    scanf("%d %d %d %lld", &a, &b, &c, &k);
    for (long long i = 0; i < k % 3; i++) rotate(&a, &b, &c);
    printf("%d %d %d\n", a, b, c);
    return 0;
}
