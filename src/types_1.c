#include <stdio.h>

int main(void) {
    // sizeof বাইটে মাপ দেয়; ফল size_t, তাই %zu || sizeof gives bytes; the result is size_t, so %zu
    printf("char      : %zu byte\n", sizeof(char));
    printf("short     : %zu bytes\n", sizeof(short));
    printf("int       : %zu bytes\n", sizeof(int));
    printf("long      : %zu bytes\n", sizeof(long));
    printf("long long : %zu bytes\n", sizeof(long long));
    printf("float     : %zu bytes\n", sizeof(float));
    printf("double    : %zu bytes\n", sizeof(double));

    int marks[10];
    printf("int[10]   : %zu bytes\n", sizeof(marks));   // ১০ × ৪ || 10 × 4
    return 0;
}
