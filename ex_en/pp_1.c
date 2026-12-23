#include <stdio.h>

#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define SWAP(t, x, y) do { t tmp_ = (x); (x) = (y); (y) = tmp_; } while (0)   // behaves like one statement

int calls = 0;
int nextValue(void) { calls++; return 10 * calls; }

int main(void) {
    int m = MAX(3, nextValue());               // nextValue() runs twice!
    printf("m = %d, but nextValue was called %d times\n", m, calls);

    int a = 1, b = 2;
    if (a < b)
        SWAP(int, a, b);                       // would break before an else without do-while(0)
    else
        printf("no swap\n");
    printf("a = %d, b = %d\n", a, b);
    return 0;
}
