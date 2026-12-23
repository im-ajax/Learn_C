#include <stdio.h>

int main(void) {
    int sum;                  // bug: never given a value!
    sum = sum + 10;           // garbage + 10 = garbage
    printf("sum = %d\n", sum);
    return 0;
}
