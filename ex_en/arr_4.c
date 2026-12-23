#include <stdio.h>

int main(void) {
    int a[] = {2, 5, 8, 12, 16, 23, 37, 41, 56, 72, 91};   // sorted
    int n = sizeof a / sizeof a[0];
    int x;
    scanf("%d", &x);

    int lo = 0, hi = n - 1, steps = 0, pos = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;      // the middle
        steps++;
        printf("check a[%d] = %d\n", mid, a[mid]);
        if (a[mid] == x) { pos = mid; break; }
        if (a[mid] < x) lo = mid + 1;      // go right
        else hi = mid - 1;                 // go left
    }
    if (pos >= 0) printf("found %d at index %d in %d steps\n", x, pos, steps);
    else printf("%d not found\n", x);
    return 0;
}
