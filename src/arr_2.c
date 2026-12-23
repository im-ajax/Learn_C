//@in 6
//@in 12 -4 30 7 30 9
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[100];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);   // &a[i] || &a[i]

    long long sum = 0;
    int mx = a[0], mn = a[0];              // প্রথম ঘর দিয়ে শুরু || start with the first element
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] > mx) mx = a[i];
        if (a[i] < mn) mn = a[i];
    }
    printf("sum = %lld, average = %.2f\n", sum, (double)sum / n);
    printf("max = %d, min = %d\n", mx, mn);
    return 0;
}
