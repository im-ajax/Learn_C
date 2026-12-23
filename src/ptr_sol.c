//@in 9 2 5
#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

void sortThree(int *a, int *b, int *c) {
    if (*a > *b) swap(a, b);
    if (*b > *c) swap(b, c);
    if (*a > *b) swap(a, b);
}

int main(void) {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    sortThree(&x, &y, &z);
    printf("%d %d %d\n", x, y, z);
    return 0;
}
