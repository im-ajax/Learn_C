#include <stdio.h>

int main(void) {
    int a[] = {29, 10, 14, 37, 13, 5};
    int n = sizeof a / sizeof a[0];
    for (int pass = 0; pass < n - 1; pass++) {
        for (int i = 0; i < n - 1 - pass; i++) {   // শেষের সাজানো অংশ বাদ || skip the sorted tail
            if (a[i] > a[i + 1]) {                 // উল্টো ক্রম? অদলবদল || out of order? swap
                int t = a[i];
                a[i] = a[i + 1];
                a[i + 1] = t;
            }
        }
        printf("after pass %d:", pass + 1);
        for (int i = 0; i < n; i++) printf(" %d", a[i]);
        printf("\n");
    }
    return 0;
}
