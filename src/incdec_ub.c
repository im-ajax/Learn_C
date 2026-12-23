//@warn
#include <stdio.h>

int main(void) {
    int i = 1;
    i = i++ + 1;              // undefined behavior: i দুবার বদলায় || i is modified twice
    printf("i = %d\n", i);    // যা আসে তার নিশ্চয়তা নেই || no guarantee what you get
    return 0;
}
