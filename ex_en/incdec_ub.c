#include <stdio.h>

int main(void) {
    int i = 1;
    i = i++ + 1;              // i is modified twice
    printf("i = %d\n", i);    // no guarantee what you get
    return 0;
}
