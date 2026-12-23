#include <stdio.h>

int main(void) {
    int x = 10;
    printf("outer x = %d\n", x);
    {
        int x = 99;                       // নতুন x: বাইরেরটাকে ঢেকে দেয় (shadowing) || a new x hides the outer one
        int y = 5;
        printf("inner x = %d, y = %d\n", x, y);
    }                                     // ভেতরের x আর y এখানে মুছে গেল || the inner x and y die here
    printf("outer x again = %d\n", x);
    // printf("%d", y);                   // এরর: y এখানে নেই || error: no y here
    for (int i = 0; i < 2; i++) {         // i শুধু লুপের ভেতরে || i exists only in the loop
        int t = i * 10;
        printf("loop: i = %d, t = %d\n", i, t);
    }
    return 0;
}
