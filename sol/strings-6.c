/*@tests
aaabccdddd
---
a
---
abcd
---
zzzzzzzzzzzz
@*/
#include <stdio.h>

char s[100005];

int main(void) {
    scanf("%100004s", s);
    for (int i = 0; s[i]; ) {
        int j = i;
        while (s[j] == s[i]) j++;
        printf("%c%d", s[i], j - i);
        i = j;
    }
    printf("\n");
    return 0;
}
