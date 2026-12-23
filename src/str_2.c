//@in Rahim
//@in I love programming in C
#include <stdio.h>
#include <string.h>

int main(void) {
    char word[50], line[200];
    scanf("%49s", word);                     // এক শব্দ || one word
    getchar();                               // শব্দের পরের \n ফেলা || discard the \n after the word
    fgets(line, sizeof line, stdin);         // পুরো লাইন || a whole line
    line[strcspn(line, "\n")] = '\0';        // শেষের \n মুছে || remove the trailing \n
    printf("word: [%s]\n", word);
    printf("line: [%s]\n", line);
    return 0;
}
