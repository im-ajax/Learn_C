//@in 4
//@in 3 8 1 6
#include <stdio.h>
// উত্তর ঠিক দেখালেও ভাগ্যের জোরে! অন্য ইনপুটে (যেমন সব ঋণাত্মক) ভুল আসবে। || The answer may look right, but only by luck! Other inputs (all negative, say) break it.

int main(void) {
    int n, a[100], max;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i <= n; i++)               // বাগ ক: <= n || bug A: <= n
        if (a[i] > max) max = a[i];            // বাগ খ: max আরম্ভ নেই || bug B: max is not initialised
    printf("max = %d\n", max);
    double avg = (a[0] + a[1] + a[2] + a[3]) / n;   // বাগ গ: পূর্ণসংখ্যার ভাগ || bug C: integer division
    printf("avg = %.2f\n", avg);
    return 0;
}
