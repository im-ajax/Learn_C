#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    int **pp = &p;                         // পয়েন্টারের পয়েন্টার
    **pp = 20;                             // দুবার ঠিকানায় গিয়ে x
    printf("x = %d\n", x);

    const char *names[] = {"Rahim", "Karim", "Ayesha"};   // স্ট্রিংয়ের পয়েন্টারের অ্যারে
    for (int i = 0; i < 3; i++)
        printf("%s starts with %c\n", names[i], *names[i]);
    return 0;
}
