/*@tests
7
4 7 2 7 4 9 2
---
1
0
---
5
2147483647 5 5 2147483647 123
@*/
/*@gen
import random
random.seed(84)
n = 24999
vals = random.sample(range(0, 2**31), n + 1)
lone = vals[-1]
arr = vals[:-1] * 2 + [lone]
random.shuffle(arr)
tests.append(f'{len(arr)}\n' + ' '.join(map(str, arr)) + '\n')
@*/
#include <stdio.h>

int main(void) {
    int m;
    unsigned x, r = 0;
    scanf("%d", &m);
    while (m--) { scanf("%u", &x); r ^= x; }
    printf("%u\n", r);
    return 0;
}
