#include <stdio.h>

int main(void) {
    int x = 10;
    printf("outer x = %d\n", x);
    {
        int x = 99;                       // নতুন x: বাইরেরটাকে ঢেকে দেয় (shadowing)
        int y = 5;
        printf("inner x = %d, y = %d\n", x, y);
    }                                     // ভেতরের x আর y এখানে মুছে গেল
    printf("outer x again = %d\n", x);
    // printf("%d", y);                   // এরর: y এখানে নেই
    for (int i = 0; i < 2; i++) {         // i শুধু লুপের ভেতরে
        int t = i * 10;
        printf("loop: i = %d, t = %d\n", i, t);
    }
    return 0;
}
