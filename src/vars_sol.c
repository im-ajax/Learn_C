#include <stdio.h>

int main(void) {
    int age = 19;
    double height = 1.68;
    char initial = 'R';

    printf("Age: %d\n", age);
    printf("Height: %.2f m\n", height);
    printf("Initial: %c\n", initial);

    age = age + 1;            // এক বছর পরে || one year later
    printf("Next year: %d\n", age);
    return 0;
}
