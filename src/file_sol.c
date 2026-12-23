//@in Learned about fopen today
//@in Files keep data after the program ends
#include <stdio.h>
#include <string.h>

int main(void) {
    FILE *f = fopen("diary.txt", "a");
    if (!f) return 1;
    char line[200];
    int k = 0;
    while (fgets(line, sizeof line, stdin)) fprintf(f, "%d. %s", ++k, line);
    fclose(f);
    f = fopen("diary.txt", "r");
    if (!f) return 1;
    int n = 0;
    while (fgets(line, sizeof line, f)) { printf("%s", line); n++; }
    fclose(f);
    printf("(%d lines)\n", n);
    return 0;
}
