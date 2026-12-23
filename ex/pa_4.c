#include <stdio.h>

int main(void) {
    int a[] = {4, -2, 7, -9, 0, 5, -1};
    int n = sizeof a / sizeof a[0];
    int *w = a;                               // লেখার পয়েন্টার
    for (int *r = a; r < a + n; r++) {        // পড়ার পয়েন্টার
        if (*r >= 0) *w++ = *r;               // রাখার মতো হলে লেখো
    }
    int m = w - a;                            // নতুন দৈর্ঘ্য
    printf("kept %d:", m);
    for (int *p = a; p < a + m; p++) printf(" %d", *p);
    printf("\n");
    return 0;
}
