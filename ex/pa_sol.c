#include <stdio.h>

int main(void) {
    int a[] = {3, 1, 4, 1, 5, 9};
    int n = 6;
    long long s = 0;
    for (int *p = a; p < a + n; p++) s += *p;
    printf("sum = %lld\n", s);
    for (int *l = a, *r = a + n - 1; l < r; l++, r--) { int t = *l; *l = *r; *r = t; }
    for (int *p = a; p < a + n; p++) printf("%d ", *p);
    printf("\n");
    const char *str = "mississippi";
    int cnt = 0;
    for (const char *p = str; *p; p++) if (*p == 's') cnt++;
    printf("'s' appears %d times\n", cnt);
    return 0;
}
