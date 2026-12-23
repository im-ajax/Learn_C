#include <stdio.h>

int main(void) {
    int n;
    long long sum = 0;                         // fix 1: initialised, wider type
    if (scanf("%d", &n) != 1 || n <= 0) return 1;
    for (int i = 0; i < n; i++) {              // fix 2: < n
        int x;
        scanf("%d", &x);
        sum += x;
        fprintf(stderr, "i=%d x=%d sum=%lld\n", i, x, sum);
    }
    printf("average = %.2f\n", (double)sum / n);   // fix 3: double division
    return 0;
}
