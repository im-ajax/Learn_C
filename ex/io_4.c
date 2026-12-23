#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    fgets(name, sizeof name, stdin);      // স্পেসসহ পুরো লাইন
    name[strcspn(name, "\n")] = '\0';     // শেষের \n মুছে ফেলা
    printf("Hello, %s! (%zu letters)\n", name, strlen(name));
    return 0;
}
