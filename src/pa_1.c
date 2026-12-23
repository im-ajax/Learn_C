#include <stdio.h>

int main(void) {
    int a[3] = {10, 20, 30};
    double d[3] = {1.5, 2.5, 3.5};
    char c[3] = {'x', 'y', 'z'};
    int *pi = a;
    double *pd = d;
    char *pc = c;
    // ঠিকানার পার্থক্য দেখি বাইটে || look at the address differences in bytes
    printf("int:    +1 moves %ld bytes, value %d\n", (char *)(pi + 1) - (char *)pi, *(pi + 1));
    printf("double: +1 moves %ld bytes, value %.1f\n", (char *)(pd + 1) - (char *)pd, *(pd + 1));
    printf("char:   +1 moves %ld bytes, value %c\n", (char *)(pc + 1) - (char *)pc, *(pc + 1));

    int *end = &a[2];
    printf("end - pi = %td elements\n", end - pi);   // উপাদান গোনে || it counts elements
    return 0;
}
