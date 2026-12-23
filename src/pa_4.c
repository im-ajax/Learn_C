#include <stdio.h>

int main(void) {
    int a[] = {4, -2, 7, -9, 0, 5, -1};
    int n = sizeof a / sizeof a[0];
    int *w = a;                               // লেখার পয়েন্টার || the write pointer
    for (int *r = a; r < a + n; r++) {        // পড়ার পয়েন্টার || the read pointer
        if (*r >= 0) *w++ = *r;               // রাখার মতো হলে লেখো || keep it: write it
    }
    int m = w - a;                            // নতুন দৈর্ঘ্য || the new length
    printf("kept %d:", m);
    for (int *p = a; p < a + m; p++) printf(" %d", *p);
    printf("\n");
    return 0;
}
