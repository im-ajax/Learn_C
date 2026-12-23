#include <stdio.h>

void apply(int *a, int n, int (*f)(int)) {      // f on every element
    for (int i = 0; i < n; i++) a[i] = f(a[i]);
}

int countIf(const int *a, int n, int (*pred)(int)) {
    int c = 0;
    for (int i = 0; i < n; i++) if (pred(a[i])) c++;
    return c;
}

int square(int x) { return x * x; }
int isEven(int x) { return x % 2 == 0; }
int isBig(int x) { return x > 10; }

int main(void) {
    int a[] = {1, 2, 3, 4, 5};
    apply(a, 5, square);                         // passing a function
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\neven: %d, big: %d\n", countIf(a, 5, isEven), countIf(a, 5, isBig));
    return 0;
}
