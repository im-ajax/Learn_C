#include <stdio.h>

int main(void) {
    int *p;                       // আবর্জনা ঠিকানা: *p ব্যবহার undefined behavior
    int *q = NULL;                // কিছুই দেখায় না
    printf("p holds %p (garbage!)\n", (void *)p);
    printf("now writing through NULL...\n");
    *q = 5;                       // NULL-এ লেখা: Segmentation fault
    printf("never reached\n");
    return 0;
}
