/*@tests
check 42 -7 +3 4x x4 007 -
---
check 0 abc 12.5 --1
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char line[2048];
    if (!fgets(line, sizeof line, stdin)) return 0;
    char *w = strtok(line, " \t\r\n");
    while ((w = strtok(NULL, " \t\r\n")) != NULL) {
        char *end;
        long v = strtol(w, &end, 10);
        if (end == w || *end != '\0') printf("%s: not a number\n", w);
        else printf("%s: int %ld\n", w, v);
    }
    return 0;
}
