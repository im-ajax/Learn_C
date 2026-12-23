//@args -n 2 -u hello world
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

int main(int argc, char *argv[]) {
    int times = 1, upper = 0, i = 1;
    for (; i < argc && argv[i][0] == '-'; i++) {          // অপশনগুলো আগে || options first
        if (strcmp(argv[i], "-u") == 0) upper = 1;
        else if (strcmp(argv[i], "-n") == 0 && i + 1 < argc) times = atoi(argv[++i]);   // পরের শব্দটা মান || the next word is the value
        else { fprintf(stderr, "usage: %s [-n N] [-u] WORDS...\n", argv[0]); return 1; }
    }
    for (int t = 0; t < times; t++) {
        for (int k = i; k < argc; k++) {
            for (char *p = argv[k]; *p; p++) putchar(upper ? toupper((unsigned char)*p) : *p);
            putchar(k + 1 < argc ? ' ' : '\n');
        }
    }
    return 0;
}
