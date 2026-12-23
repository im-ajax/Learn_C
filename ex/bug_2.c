#include <stdio.h>
#include <assert.h>

int find(const int a[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {                     // <= : এক উপাদানের পরিসরও দেখা চাই
        int mid = lo + (hi - lo) / 2;      // (lo + hi) / 2 বড় সংখ্যায় overflow করে
        fprintf(stderr, "  lo=%d hi=%d mid=%d\n", lo, hi, mid);   // ডিবাগ প্রিন্ট stderr-এ
        if (a[mid] == x) return mid;
        if (a[mid] < x) lo = mid + 1;      // lo = mid দিলে অসীম লুপ হতো
        else hi = mid - 1;
    }
    return -1;
}

int main(void) {
    int a[] = {2, 5, 8, 12, 16, 23, 38};
    int i = find(a, 7, 23);
    assert(i == -1 || a[i] == 23);         // "এমন কখনো হওয়ার কথা না" যাচাই
    printf("23 is at index %d\n", i);
    printf("7 is at index %d\n", find(a, 7, 7));
    return 0;
}
