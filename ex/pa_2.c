#include <stdio.h>

int main(void) {
    int a[5] = {2, 4, 6, 8, 10};
    int n = 5;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);         // ১. ইনডেক্স
    printf("\n");
    for (int i = 0; i < n; i++) printf("%d ", *(a + i));     // ২. একই জিনিস
    printf("\n");
    for (int *p = a; p < a + n; p++) printf("%d ", *p);      // ৩. পয়েন্টার চলে
    printf("\n");
    int *p = a;
    while (p < a + n) printf("%d ", *p++);                   // ৪. *p++
    printf("\n");
    return 0;
}
