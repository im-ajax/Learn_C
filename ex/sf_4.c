#include <stdio.h>
#include <string.h>
#include <stdlib.h>

int main(void) {
    char line[200];
    fgets(line, sizeof line, stdin);
    long long sum = 0;
    int count = 0;
    char *tok = strtok(line, ",");           // প্রথম টুকরো
    while (tok != NULL) {
        sum += atoi(tok);                    // শুরুর স্পেস atoi নিজেই এড়ায়
        count++;
        tok = strtok(NULL, ",");             // পরের টুকরো
    }
    printf("%d numbers, sum = %lld\n", count, sum);
    return 0;
}
