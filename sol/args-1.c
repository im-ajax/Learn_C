/*@tests
./app hello 42
---
prog
---
gcc   -Wall  main.c -o main
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char line[600], *argv[300];
    int argc = 0;
    if (!fgets(line, sizeof line, stdin)) return 0;
    for (char *w = strtok(line, " \t\r\n"); w; w = strtok(NULL, " \t\r\n")) argv[argc++] = w;
    printf("argc = %d\n", argc);
    for (int i = 0; i < argc; i++) printf("argv[%d] = %s\n", i, argv[i]);
    return 0;
}
