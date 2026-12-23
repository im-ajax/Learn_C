#include <stdio.h>

int main(void) {
    int *p;                       // a garbage address: using *p is undefined behavior
    int *q = NULL;                // points to nothing
    printf("p holds %p (garbage!)\n", (void *)p);
    printf("now writing through NULL...\n");
    *q = 5;                       // writing through NULL: Segmentation fault
    printf("never reached\n");
    return 0;
}
