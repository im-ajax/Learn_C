//@in racecar
#include <stdio.h>

int main(void) {
    char s[101];
    scanf("%100s", s);
    int len = 0;
    while (s[len] != '\0') len++;            // নিজে দৈর্ঘ্য গোনা || count the length ourselves
    printf("length = %d\n", len);

    int pal = 1;
    for (int i = 0, j = len - 1; i < j; i++, j--) {
        if (s[i] != s[j]) { pal = 0; break; }
    }
    printf("%s is %sa palindrome\n", s, pal ? "" : "not ");

    for (int i = 0, j = len - 1; i < j; i++, j--) {      // উল্টো করা || reverse in place
        char t = s[i]; s[i] = s[j]; s[j] = t;
    }
    printf("reversed: %s\n", s);
    return 0;
}
