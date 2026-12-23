#include <stdio.h>

int main(void) {
    int i;
    for (i = 0; i < 5; i++);   // the ; makes the body empty
    {
        printf("i = %d\n", i); // only once, with i = 5
    }
    return 0;
}
