/*@tests
5
1 2 3 4 5
---
3
1000000000 1000000000 1000000000
---
1
-7
@*/
/*@gen
import random
random.seed(72)
n = 10000
a = [random.randint(-10**9, 10**9) for _ in range(n)]
tests.append(f'{n}\n' + ' '.join(map(str, a)) + '\n')
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    FILE *f = fopen("nums.txt", "w");
    if (!f) return 1;
    for (int i = 0; i < n; i++) { long long x; scanf("%lld", &x); fprintf(f, "%lld\n", x); }
    fclose(f);
    f = fopen("nums.txt", "r");
    if (!f) return 1;
    long long x, sum = 0;
    int count = 0;
    while (fscanf(f, "%lld", &x) == 1) { sum += x; count++; }
    fclose(f);
    printf("%lld %d\n", sum, count);
    return 0;
}
