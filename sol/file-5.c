/*@tests
Rahim,78
Ayesha,92
broken line
Karim,85
Nila,abc
Tumpa,101

Sumi,92
---
nothing here
,
x,
---
Solo,0
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char line[512], best[512] = "";
    int valid = 0, bad = 0, top = -1;
    double sum = 0;
    while (fgets(line, sizeof line, stdin)) {
        line[strcspn(line, "\r\n")] = '\0';
        char *comma = strchr(line, ',');
        int m;
        char extra;
        if (!comma || comma == line || sscanf(comma + 1, "%d %c", &m, &extra) != 1 || m < 0 || m > 100) { bad++; continue; }
        *comma = '\0';
        valid++;
        sum += m;
        if (m > top) { top = m; strcpy(best, line); }
    }
    printf("%d %d\n", valid, bad);
    if (valid) {
        printf("%s %d\n", best, top);
        printf("%.2f\n", sum / valid);
    }
    return 0;
}
