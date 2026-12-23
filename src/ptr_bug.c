//@warn
#include <stdio.h>

int main(void) {
    int *p;                       // আবর্জনা ঠিকানা: *p ব্যবহার undefined behavior || a garbage address: using *p is undefined behavior
    int *q = NULL;                // কিছুই দেখায় না || points to nothing
    printf("p holds %p (garbage!)\n", (void *)p);
    printf("now writing through NULL...\n");
    *q = 5;                       // NULL-এ লেখা: Segmentation fault || writing through NULL: Segmentation fault
    printf("never reached\n");
    return 0;
}
