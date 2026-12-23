/*@tests
Hello World
---
The quick brown fox jumps over the lazy dog. AAA!
---
1234 ...
---
bBaA
@*/
#include <stdio.h>
#include <ctype.h>

int main(void) {
    long cnt[26] = {0};
    int c;
    while ((c = fgetc(stdin)) != EOF)
        if (isalpha(c)) cnt[tolower(c) - 'a']++;
    int used[26] = {0};
    for (;;) {
        int b = -1;
        for (int i = 0; i < 26; i++)
            if (!used[i] && cnt[i] > 0 && (b < 0 || cnt[i] > cnt[b])) b = i;
        if (b < 0) break;
        used[b] = 1;
        printf("%c %ld\n", 'a' + b, cnt[b]);
    }
    return 0;
}
