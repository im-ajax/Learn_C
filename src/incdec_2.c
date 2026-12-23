#include <stdio.h>

int main(void) {
    int x = 5;
    int y = x++;               // আগে ব্যবহার, পরে বাড়ানো || use first, then grow
    printf("y = x++ : y = %d, x = %d\n", y, x);

    int z = ++x;               // আগে বাড়ানো, পরে ব্যবহার || grow first, then use
    printf("z = ++x : z = %d, x = %d\n", z, x);

    int w = 10 * x--;          // পুরনো 7 দিয়ে গুণ || multiplied with the old 7
    printf("w = 10 * x-- : w = %d, x = %d\n", w, x);
    return 0;
}
