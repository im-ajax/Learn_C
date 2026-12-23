#include <stdio.h>

int main(void) {
    int i = 1;
    i = i++ + 1;              // undefined behavior: i দুবার বদলায়
    printf("i = %d\n", i);    // যা আসে তার নিশ্চয়তা নেই
    return 0;
}
