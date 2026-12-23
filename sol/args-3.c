/*@tests
tool -u hello world
---
tool -r -u abc xyz
---
tool plain words
---
tool -r stressed -u
@*/
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char line[2048], *argv[512];
    int argc = 0;
    if (!fgets(line, sizeof line, stdin)) return 0;
    for (char *w = strtok(line, " \t\r\n"); w; w = strtok(NULL, " \t\r\n")) argv[argc++] = w;
    int up = 0, rev = 0, i = 1;
    for (; i < argc && argv[i][0] == '-'; i++) {
        if (strcmp(argv[i], "-u") == 0) up = 1;
        else if (strcmp(argv[i], "-r") == 0) rev = 1;
    }
    for (int k = i; k < argc; k++) {
        char *s = argv[k];
        int n = strlen(s);
        if (rev) for (int a = 0, b = n - 1; a < b; a++, b--) { char t = s[a]; s[a] = s[b]; s[b] = t; }
        if (up) for (int a = 0; a < n; a++) s[a] = toupper((unsigned char)s[a]);
        printf("%s%s", s, k + 1 < argc ? " " : "");
    }
    printf("\n");
    return 0;
}
