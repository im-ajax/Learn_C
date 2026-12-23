/*@tests
Rahim Uddin
87.25
---
Cody
100
---
Mohammad Abdur Rahman Khan
5.04
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    char name[64];
    double score;
    fgets(name, sizeof name, stdin);
    name[strcspn(name, "\n")] = '\0';      // শেষের \n মুছুন || drop the trailing \n
    scanf("%lf", &score);
    printf("Name: %s | Score: %6.1f\n", name, score);
    return 0;
}
