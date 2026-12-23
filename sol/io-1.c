/*@tests
Rahim 21
---
Ayesha 9
---
X 100
@*/
#include <stdio.h>

int main(void) {
    char name[31];
    int age;
    scanf("%30s %d", name, &age);
    printf("Hello %s, you are %d years old.\n", name, age);
    return 0;
}
