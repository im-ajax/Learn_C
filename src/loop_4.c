//@in 12 7 30 5 16
#include <stdio.h>

int main(void) {
    int x, count = 0;
    long long sum = 0;
    while (scanf("%d", &x) == 1) {     // যতক্ষণ সংখ্যা আসে || as long as numbers arrive
        sum += x;
        count++;
    }
    if (count > 0)
        printf("%d numbers, average %.2f\n", count, (double)sum / count);
    else
        printf("no numbers\n");
    return 0;
}
