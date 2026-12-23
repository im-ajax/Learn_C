//@in 7
//@in 4 9 2 9 6 1 8
//@in 9
#include <stdio.h>

int main(void) {
    int n, a[1000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = n - 1; i >= 0; i--) printf("%d ", a[i]);
    printf("\n");
    int even = 0;
    for (int i = 0; i < n; i++) if (a[i] % 2 == 0) even++;
    printf("even: %d\n", even);
    int x, pos = -1;
    scanf("%d", &x);
    for (int i = 0; i < n; i++) if (a[i] == x) { pos = i; break; }
    printf("first index of %d: %d\n", x, pos);
    return 0;
}
