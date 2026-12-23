/*@tests
3
Hello, World!
---
-1
abc XYZ
---
26
Same text 123
---
1000000001
Zebra zoo
@*/
#include <stdio.h>
#include <ctype.h>

int main(void) {
    long long k;
    char s[1100];
    scanf("%lld", &k);
    getchar();                                  // k-এর পরের \n || the \n after k
    if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
    int sh = (int)(((k % 26) + 26) % 26);
    for (int i = 0; s[i]; i++) {
        unsigned char c = s[i];
        if (islower(c)) s[i] = 'a' + (c - 'a' + sh) % 26;
        else if (isupper(c)) s[i] = 'A' + (c - 'A' + sh) % 26;
    }
    printf("%s", s);
    return 0;
}
