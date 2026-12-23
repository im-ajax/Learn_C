#include <stdio.h>

int main(void) {
    int a[] = {4, -2, 7, -9, 0, 5, -1};
    int n = sizeof a / sizeof a[0];
    int *w = a;                               // the write pointer
    for (int *r = a; r < a + n; r++) {        // the read pointer
        if (*r >= 0) *w++ = *r;               // keep it: write it
    }
    int m = w - a;                            // the new length
    printf("kept %d:", m);
    for (int *p = a; p < a + m; p++) printf(" %d", *p);
    printf("\n");
    return 0;
}
