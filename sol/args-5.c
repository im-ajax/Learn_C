/*@tests
app -n 5 -v file1 file2
---
app
---
app a -s hi b -v -n 2
---
app x -n
---
app -x
---
app -s
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char line[2048], *argv[512], *pos[512];
    int argc = 0, np = 0;
    if (!fgets(line, sizeof line, stdin)) return 0;
    for (char *w = strtok(line, " \t\r\n"); w; w = strtok(NULL, " \t\r\n")) argv[argc++] = w;
    char *n = "1", *s = "none";
    int v = 0;
    for (int i = 1; i < argc; i++) {
        if (argv[i][0] != '-') { pos[np++] = argv[i]; continue; }
        if (strcmp(argv[i], "-v") == 0) v = 1;
        else if (strcmp(argv[i], "-n") == 0 || strcmp(argv[i], "-s") == 0) {
            if (i + 1 >= argc) { printf("error: %s needs a value\n", argv[i]); return 0; }
            if (argv[i][1] == 'n') n = argv[++i]; else s = argv[++i];
        } else { printf("error: unknown option %s\n", argv[i]); return 0; }
    }
    printf("n=%s\ns=%s\nv=%d\npos:", n, s, v);
    for (int i = 0; i < np; i++) printf(" %s", pos[i]);
    printf("\n");
    return 0;
}
