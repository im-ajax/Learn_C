#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    int **pp = &p;                         // a pointer to a pointer
    **pp = 20;                             // two hops reach x
    printf("x = %d\n", x);

    const char *names[] = {"Rahim", "Karim", "Ayesha"};   // an array of string pointers
    for (int i = 0; i < 3; i++)
        printf("%s starts with %c\n", names[i], *names[i]);
    return 0;
}
