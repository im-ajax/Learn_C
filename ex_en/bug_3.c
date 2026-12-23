#include <stdio.h>
// The answer may look right, but only by luck! Other inputs (all negative, say) break it.

int main(void) {
    int n, a[100], max;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i <= n; i++)               // bug A: <= n
        if (a[i] > max) max = a[i];            // bug B: max is not initialised
    printf("max = %d\n", max);
    double avg = (a[0] + a[1] + a[2] + a[3]) / n;   // bug C: integer division
    printf("avg = %.2f\n", avg);
    return 0;
}
