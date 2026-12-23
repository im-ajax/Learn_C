/*@tests
RED 5
---
GREEN 1
---
YELLOW 1
---
RED 0
---
GREEN 1000000000000000000
@*/
#include <stdio.h>
#include <string.h>

enum Light { RED, GREEN, YELLOW };
const char *NAMES[] = {"RED", "GREEN", "YELLOW"};

int main(void) {
    char s[10];
    unsigned long long n;
    scanf("%9s %llu", s, &n);
    int start = 0;
    for (int i = 0; i < 3; i++) if (strcmp(s, NAMES[i]) == 0) start = i;
    unsigned long long pos = start + n;
    printf("%s %llu\n", NAMES[pos % 3], pos / 3);
    return 0;
}
