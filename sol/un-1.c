/*@tests
RED
---
GREEN
---
BLUE
@*/
#include <stdio.h>
#include <string.h>

enum Color { RED, GREEN, BLUE };
const char *NAMES[] = {"RED", "GREEN", "BLUE"};

int main(void) {
    char s[10];
    scanf("%9s", s);
    enum Color c = RED;
    for (int i = 0; i < 3; i++) if (strcmp(s, NAMES[i]) == 0) c = (enum Color)i;
    printf("%d %s\n", c, NAMES[(c + 1) % 3]);
    return 0;
}
