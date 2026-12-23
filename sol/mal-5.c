/*@tests
3
first line
second  line with spaces
third
---
1
only one
---
4
a
bb
ccc
dddd
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n;
    char buf[256], *lines[100];
    scanf("%d", &n);
    fgets(buf, sizeof buf, stdin);              // n-এর পরের \n || the \n after n
    for (int i = 0; i < n; i++) {
        if (!fgets(buf, sizeof buf, stdin)) buf[0] = '\0';
        buf[strcspn(buf, "\n")] = '\0';
        lines[i] = malloc(strlen(buf) + 1);
        strcpy(lines[i], buf);
    }
    for (int i = n - 1; i >= 0; i--) { printf("%s\n", lines[i]); free(lines[i]); }
    return 0;
}
