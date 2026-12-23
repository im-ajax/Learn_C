/*@tests
3
Hello world
C files are fun
last line
---
1
only one
---
4
a
  spaced  out
x y z
end
@*/
#include <stdio.h>

int main(void) {
    int n;
    char line[256];
    if (scanf("%d", &n) != 1) return 0;
    int ch;
    while ((ch = getchar()) != '\n' && ch != EOF) {}
    FILE *f = fopen("lines.txt", "w");
    if (!f) return 1;
    for (int k = 1; k <= n && fgets(line, sizeof line, stdin); k++) fprintf(f, "%d: %s", k, line);
    fclose(f);
    f = fopen("lines.txt", "r");
    if (!f) return 1;
    while (fgets(line, sizeof line, f)) fputs(line, stdout);
    fclose(f);
    return 0;
}
