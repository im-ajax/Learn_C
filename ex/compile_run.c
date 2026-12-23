#include <stdio.h>

int main(void) {
    int total = 100, people = 0;
    printf("Sharing %d sweets...\n", total);
    int each = total / people;   // people = 0: শূন্য দিয়ে ভাগ!
    printf("Each gets %d\n", each);
    return 0;
}
