//@in 5
//@in 3 9 4 7 1
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = malloc(n * sizeof *a);       // n টি int-এর জায়গা || room for n ints
    if (a == NULL) {                      // সবসময় যাচাই || always check
        printf("out of memory\n");
        return 1;
    }
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);   // অ্যারের মতোই || just like an array
    int *z = calloc(n, sizeof *z);        // calloc: সব 0 || calloc: all zero
    for (int i = 0; i < n; i++) z[i] = a[n - 1 - i];
    for (int i = 0; i < n; i++) printf("%d ", z[i]);
    printf("\n");
    free(a);                              // ফেরত দাও || give it back
    free(z);
    return 0;
}
