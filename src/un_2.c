#include <stdio.h>
#include <math.h>

typedef unsigned long long u64;           // ছোট নাম || a short name
typedef struct { double x, y; } Point;    // struct না লিখেই || without writing struct

double dist(Point a, Point b) {
    return sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
}

int main(void) {
    u64 big = 18446744073709551615ULL;    // সর্বোচ্চ unsigned long long || the maximum unsigned long long
    Point a = {0, 0}, b = {3, 4};
    printf("big = %llu\n", big);
    printf("distance = %.1f\n", dist(a, b));
    return 0;
}
