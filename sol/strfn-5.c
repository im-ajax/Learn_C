/*@tests
12, 7,30 , 5,  -4
---
3, ,5
---
42
---
1000000000,1000000000,1000000000
---
, ,
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char s[1100];
    if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
    long long sum = 0, x;
    int cnt = 0;
    for (char *tok = strtok(s, ",\n"); tok; tok = strtok(NULL, ",\n"))
        if (sscanf(tok, "%lld", &x) == 1) { sum += x; cnt++; }
    printf("%lld %d\n", sum, cnt);
    return 0;
}
