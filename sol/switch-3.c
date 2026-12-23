/*@tests
a
---
E
---
b
---
Z
---
7
---
?
---
u
@*/
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char c;
    scanf(" %c", &c);
    switch (c) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            printf("Vowel\n");
            break;
        default:
            if (isalpha((unsigned char)c)) printf("Consonant\n");
            else printf("Not a letter\n");
    }
    return 0;
}
