#include <stdio.h>

struct Point { int x, y; };

void moveByValue(struct Point p) { p.x += 10; }        // কপি বদলায় || changes a copy
void moveByPointer(struct Point *p) { p->x += 10; }    // আসলটা বদলায় || changes the original

struct Point mid(struct Point a, struct Point b) {      // struct ফেরতও দেওয়া যায় || structs can be returned
    struct Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2};
    return m;
}

int main(void) {
    struct Point a = {1, 2};
    moveByValue(a);
    printf("after moveByValue:   (%d, %d)\n", a.x, a.y);
    moveByPointer(&a);
    printf("after moveByPointer: (%d, %d)\n", a.x, a.y);
    struct Point b = {5, 8};
    struct Point m = mid(a, b);
    printf("middle of (%d,%d) and (%d,%d) = (%d, %d)\n", a.x, a.y, b.x, b.y, m.x, m.y);
    return 0;
}
