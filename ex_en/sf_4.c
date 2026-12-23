#include <stdio.h>
#include <string.h>
#include <stdlib.h>

int main(void) {
    char line[200];
    fgets(line, sizeof line, stdin);
    long long sum = 0;
    int count = 0;
    char *tok = strtok(line, ",");           // the first piece
    while (tok != NULL) {
        sum += atoi(tok);                    // atoi skips leading spaces
        count++;
        tok = strtok(NULL, ",");             // the next piece
    }
    printf("%d numbers, sum = %lld\n", count, sum);
    return 0;
}
