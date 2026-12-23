/*@tests
4
10 20 30 40
---
1
-5
---
5
1 2 2 3 1000000
@*/
#include <stdio.h>

double addAndAverage(int x) {
    static long long sum = 0;
    static int count = 0;
    sum += x;
    count++;
    return (double)sum / count;
}

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        printf("%.2f\n", addAndAverage(x));
    }
    return 0;
}
