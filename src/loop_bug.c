//@warn
#include <stdio.h>

int main(void) {
    int i;
    for (i = 0; i < 5; i++);   // ; বডি খালি করে দেয় || the ; makes the body empty
    {
        printf("i = %d\n", i); // মাত্র একবার, i = 5 || only once, with i = 5
    }
    return 0;
}
