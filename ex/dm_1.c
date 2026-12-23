#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = malloc(n * sizeof *a);       // n টি int-এর জায়গা
    if (a == NULL) {                      // সবসময় যাচাই
        printf("out of memory\n");
        return 1;
    }
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);   // অ্যারের মতোই
    int *z = calloc(n, sizeof *z);        // calloc: সব 0
    for (int i = 0; i < n; i++) z[i] = a[n - 1 - i];
    for (int i = 0; i < n; i++) printf("%d ", z[i]);
    printf("\n");
    free(a);                              // ফেরত দাও
    free(z);
    return 0;
}
