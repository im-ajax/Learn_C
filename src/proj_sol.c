//@in 4
//@in Rahim 78 65 90
//@in Ayesha 92 88 95
//@in Karim 55 38 70
//@in Nila 80 80 80
//@in 2
#include <stdio.h>
#include <stdlib.h>

struct Student { char name[32]; int m[3]; };

int byTotal(const void *x, const void *y) {
    const struct Student *p = x, *q = y;
    return (q->m[0] + q->m[1] + q->m[2]) - (p->m[0] + p->m[1] + p->m[2]);
}

int main(void) {
    int n, k;
    struct Student s[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%31s %d %d %d", s[i].name, &s[i].m[0], &s[i].m[1], &s[i].m[2]);
    for (int j = 0; j < 3; j++) {                       // stats
        int hi = 0, lo = 100, fail = 0, sum = 0;
        for (int i = 0; i < n; i++) {
            int v = s[i].m[j];
            sum += v;
            if (v > hi) hi = v;
            if (v < lo) lo = v;
            if (v < 40) fail++;
        }
        printf("subject %d: avg %.1f, high %d, low %d, failed %d\n", j + 1, (double)sum / n, hi, lo, fail);
    }
    scanf("%d", &k);                                     // top k
    qsort(s, n, sizeof s[0], byTotal);
    for (int i = 0; i < k && i < n; i++) printf("top %d: %s\n", i + 1, s[i].name);
    return 0;
}
