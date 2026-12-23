#include <stdio.h>
// উত্তর ঠিক দেখালেও ভাগ্যের জোরে! অন্য ইনপুটে (যেমন সব ঋণাত্মক) ভুল আসবে।

int main(void) {
    int n, a[100], max;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i <= n; i++)               // বাগ ক: <= n
        if (a[i] > max) max = a[i];            // বাগ খ: max আরম্ভ নেই
    printf("max = %d\n", max);
    double avg = (a[0] + a[1] + a[2] + a[3]) / n;   // বাগ গ: পূর্ণসংখ্যার ভাগ
    printf("avg = %.2f\n", avg);
    return 0;
}
