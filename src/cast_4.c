//@in m 7
#include <stdio.h>

int main(void) {
    char c, d;
    scanf(" %c %c", &c, &d);
    printf("upper: %c\n", c - 'a' + 'A');         // 'm' → 'M'
    printf("position: %d\n", c - 'a' + 1);        // m = 13
    printf("digit value: %d\n", d - '0');         // '7' → 7
    printf("next letter: %c\n", (c - 'a' + 1) % 26 + 'a');   // z হলে a || wraps z to a
    return 0;
}
