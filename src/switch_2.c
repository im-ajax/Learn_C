//@in E
#include <stdio.h>

int main(void) {
    char c;
    scanf(" %c", &c);
    switch (c) {
        case 'a': case 'e': case 'i': case 'o': case 'u':   // একসাথে কয়েকটা case || several cases together
        case 'A': case 'E': case 'I': case 'O': case 'U':
            printf("%c is a vowel\n", c);
            break;
        default:
            printf("%c is not a vowel\n", c);
    }
    return 0;
}
