//@in   the quick   brown fox
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[200];
    fgets(s, sizeof s, stdin);
    int words = 0, inWord = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (isspace((unsigned char)s[i])) {
            inWord = 0;
        } else {
            if (!inWord) {                                  // নতুন শব্দের শুরু || start of a new word
                words++;
                s[i] = toupper((unsigned char)s[i]);        // প্রথম অক্ষর বড় হাতে || capitalise it
            }
            inWord = 1;
        }
    }
    printf("words = %d\n", words);
    printf("%s", s);
    return 0;
}
