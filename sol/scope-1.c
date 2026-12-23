/*@tests
3
---
1
---
7
@*/
#include <stdio.h>

int nextId(void) {
    static int id = 0;
    return ++id;
}

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) printf("ID-%d\n", nextId());
    return 0;
}
