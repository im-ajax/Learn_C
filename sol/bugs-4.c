/*@tests
hello world from C
one
  spaced   out   words
---
a b c d e
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char line[1100];
    while (fgets(line, sizeof line, stdin)) {
        char *w[600];
        int n = 0;
        for (char *t = strtok(line, " \t\r\n"); t; t = strtok(NULL, " \t\r\n")) w[n++] = t;
        for (int i = n - 1; i >= 0; i--) printf("%s%s", w[i], i ? " " : "");
        printf("\n");
    }
    return 0;
}
