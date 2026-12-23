#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int up(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;   // নিজের টাইপে কাস্ট || cast to our type
    return (a > b) - (a < b);                       // overflow-নিরাপদ || overflow-safe
}

int down(const void *x, const void *y) { return up(y, x); }

int byName(const void *x, const void *y) {
    return strcmp(*(const char *const *)x, *(const char *const *)y);   // উপাদান char *, তাই char ** || elements are char *, so char **
}

int main(void) {
    int a[] = {42, -7, 2147483647, 0, -2147483647 - 1, 13};
    int n = sizeof a / sizeof a[0];
    qsort(a, n, sizeof a[0], up);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    qsort(a, n, sizeof a[0], down);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    const char *names[] = {"mango", "apple", "kiwi", "banana"};
    qsort(names, 4, sizeof names[0], byName);
    for (int i = 0; i < 4; i++) printf("%s ", names[i]);
    printf("\n");
    return 0;
}
