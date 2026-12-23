#include <stdio.h>

int main(void) {
    char c = 'A';
    printf("%c has code %d\n", c, c);       // একই মান, দুই রূপে || the same value, two views
    printf("next: %c\n", c + 1);            // 66 = 'B'
    printf("lowercase: %c\n", c + 32);      // 'a' = 97
    char d = '7';
    printf("'7' as a number: %d\n", d - '0');   // 55 - 48 = 7
    return 0;
}
