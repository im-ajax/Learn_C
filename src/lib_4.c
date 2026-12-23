#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int cmp(const void *a, const void *b) { int x = *(const int *)a, y = *(const int *)b; return (x > y) - (x < y); }

int main(void) {
    enum { N = 20000 };
    static int a[N], b[N];
    srand(1);
    for (int i = 0; i < N; i++) a[i] = b[i] = rand();

    clock_t t0 = clock();
    for (int i = 1; i < N; i++) {                       // ইনসার্শন সর্ট: n² || insertion sort: n²
        int v = a[i], j = i - 1;
        while (j >= 0 && a[j] > v) { a[j + 1] = a[j]; j--; }
        a[j + 1] = v;
    }
    double t1 = (double)(clock() - t0) / CLOCKS_PER_SEC;

    t0 = clock();
    qsort(b, N, sizeof b[0], cmp);                      // n log n
    double t2 = (double)(clock() - t0) / CLOCKS_PER_SEC;

    int same = 1;
    for (int i = 0; i < N; i++) if (a[i] != b[i]) same = 0;
    printf("same result: %s\n", same ? "yes" : "no");
    printf("insertion sort is %s than qsort\n", t1 > t2 ? "slower" : "faster");
    printf("(insertion %.3f s, qsort %.3f s)\n", t1, t2);

    time_t now = time(NULL);
    printf("seconds since 1970: more than %ld\n", 1700000000L);
    printf("this year is after 2023: %s\n", now > 1700000000 ? "yes" : "no");
    return 0;
}
