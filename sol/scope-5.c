/*@tests
42 5
---
0 10
---
2147483647 3
---
12345 20
@*/
#include <stdio.h>

static unsigned long long state;

void setSeed(unsigned long long s) { state = s; }

unsigned next(void) {
    state = (state * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return (unsigned)(state % 100);
}

int main(void) {
    unsigned long long seed;
    int n;
    scanf("%llu %d", &seed, &n);
    setSeed(seed);
    for (int i = 0; i < n; i++) printf(i ? " %u" : "%u", next());
    printf("\n");
    return 0;
}
