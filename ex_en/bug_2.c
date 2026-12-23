#include <stdio.h>
#include <assert.h>

int find(const int a[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {                     // <= : a one-element range must be checked too
        int mid = lo + (hi - lo) / 2;      // (lo + hi) / 2 overflows for huge values
        fprintf(stderr, "  lo=%d hi=%d mid=%d\n", lo, hi, mid);   // debug print to stderr
        if (a[mid] == x) return mid;
        if (a[mid] < x) lo = mid + 1;      // lo = mid would loop forever
        else hi = mid - 1;
    }
    return -1;
}

int main(void) {
    int a[] = {2, 5, 8, 12, 16, 23, 38};
    int i = find(a, 7, 23);
    assert(i == -1 || a[i] == 23);         // a "can never happen" check
    printf("23 is at index %d\n", i);
    printf("7 is at index %d\n", find(a, 7, 7));
    return 0;
}
