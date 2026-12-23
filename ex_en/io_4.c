#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    fgets(name, sizeof name, stdin);      // the whole line, spaces included
    name[strcspn(name, "\n")] = '\0';     // remove the trailing \n
    printf("Hello, %s! (%zu letters)\n", name, strlen(name));
    return 0;
}
