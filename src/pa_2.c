#include <stdio.h>

int main(void) {
    int a[5] = {2, 4, 6, 8, 10};
    int n = 5;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);         // ১. ইনডেক্স || 1. index
    printf("\n");
    for (int i = 0; i < n; i++) printf("%d ", *(a + i));     // ২. একই জিনিস || 2. the same thing
    printf("\n");
    for (int *p = a; p < a + n; p++) printf("%d ", *p);      // ৩. পয়েন্টার চলে || 3. a moving pointer
    printf("\n");
    int *p = a;
    while (p < a + n) printf("%d ", *p++);                   // ৪. *p++ || 4. *p++
    printf("\n");
    return 0;
}
