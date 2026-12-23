/*@tests
5
1 6 8 1023 1024
---
2
2147483647 1073741824
@*/
/*@gen
import random
random.seed(82)
q = 1500
xs = [random.choice([1 << random.randint(0, 30), random.randint(1, 2**31 - 1)]) for _ in range(q)]
tests.append(f'{q}\n' + ' '.join(map(str, xs)) + '\n')
@*/
#include <stdio.h>

int main(void) {
    int q;
    scanf("%d", &q);
    while (q--) {
        unsigned x;
        scanf("%u", &x);
        printf("%d %s\n", __builtin_popcount(x), (x & (x - 1)) == 0 ? "yes" : "no");
    }
    return 0;
}
