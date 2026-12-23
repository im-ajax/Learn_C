#include <stdio.h>
#include <string.h>

int main(void) {
    char word[50], line[200];
    scanf("%49s", word);                     // one word
    getchar();                               // discard the \n after the word
    fgets(line, sizeof line, stdin);         // a whole line
    line[strcspn(line, "\n")] = '\0';        // remove the trailing \n
    printf("word: [%s]\n", word);
    printf("line: [%s]\n", line);
    return 0;
}
