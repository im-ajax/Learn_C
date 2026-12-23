/*@tests
Listen Silent
---
apple paple
---
abc abd
---
aab abb
---
Dormitory DirtyRoom
@*/
#include <stdio.h>
#include <ctype.h>

char a[100005], b[100005];

int main(void) {
    scanf("%100004s %100004s", a, b);
    int cnt[26] = {0};
    for (int i = 0; a[i]; i++) cnt[tolower((unsigned char)a[i]) - 'a']++;
    for (int i = 0; b[i]; i++) cnt[tolower((unsigned char)b[i]) - 'a']--;
    int ok = 1;
    for (int k = 0; k < 26; k++) if (cnt[k]) ok = 0;
    printf(ok ? "Anagram\n" : "Not anagram\n");
    return 0;
}
