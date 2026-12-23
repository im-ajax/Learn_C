//@in Hello World 2025!
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[300];
    fgets(s, sizeof s, stdin);
    int L = 0, D = 0, S = 0, O = 0;
    for (int i = 0; s[i] && s[i] != '\n'; i++) {
        unsigned char c = s[i];
        if (isalpha(c)) L++;
        else if (isdigit(c)) D++;
        else if (isspace(c)) S++;
        else O++;
    }
    printf("letters %d, digits %d, spaces %d, others %d\n", L, D, S, O);
    for (int i = 0; s[i]; i++) s[i] = toupper((unsigned char)s[i]);
    printf("%s", s);
    return 0;
}
