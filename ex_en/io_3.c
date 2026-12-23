#include <stdio.h>

int main(void) {
    int age;
    char ans;
    char name[20];

    scanf("%d", &age);
    scanf(" %c", &ans);       // the space skips the leftover Enter
    scanf("%19s", name);      // an array: no &; at most 19 chars

    printf("age=%d ans=%c name=%s\n", age, ans, name);   // %s read only the first word
    return 0;
}
