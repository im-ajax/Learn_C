#include <stdio.h>
#include <string.h>

int main(void) {
    char word[50], line[200];
    scanf("%49s", word);                     // এক শব্দ
    getchar();                               // শব্দের পরের \n ফেলা
    fgets(line, sizeof line, stdin);         // পুরো লাইন
    line[strcspn(line, "\n")] = '\0';        // শেষের \n মুছে
    printf("word: [%s]\n", word);
    printf("line: [%s]\n", line);
    return 0;
}
