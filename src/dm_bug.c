//@warn
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = malloc(4 * sizeof *p);
    p[0] = 1;
    free(p);
    printf("freed once\n");
    free(p);                      // একই ব্লক দুবার! || the same block twice!
    printf("never printed\n");
    return 0;
}
