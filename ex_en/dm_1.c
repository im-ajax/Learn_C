#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = malloc(n * sizeof *a);       // room for n ints
    if (a == NULL) {                      // always check
        printf("out of memory\n");
        return 1;
    }
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);   // just like an array
    int *z = calloc(n, sizeof *z);        // calloc: all zero
    for (int i = 0; i < n; i++) z[i] = a[n - 1 - i];
    for (int i = 0; i < n; i++) printf("%d ", z[i]);
    printf("\n");
    free(a);                              // give it back
    free(z);
    return 0;
}
