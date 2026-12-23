/*@tests
sum 4 5 6
---
sum
---
sum 1000000000 1000000000 1000000000 -7
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char line[4096];
    if (!fgets(line, sizeof line, stdin)) return 0;
    long long sum = 0;
    char *w = strtok(line, " \t\r\n");
    while ((w = strtok(NULL, " \t\r\n")) != NULL) sum += atoll(w);
    printf("%lld\n", sum);
    return 0;
}
