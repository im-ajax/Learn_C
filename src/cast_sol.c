//@in 78 85 91 66 80
#include <stdio.h>

int main(void) {
    int m1, m2, m3, m4, m5;
    scanf("%d %d %d %d %d", &m1, &m2, &m3, &m4, &m5);
    int total = m1 + m2 + m3 + m4 + m5;
    printf("Total: %d\n", total);
    printf("Wrong average: %d\n", total / 5);
    printf("Average: %.2f\n", (double)total / 5);
    printf("Percentage: %.2f%%\n", total * 100.0 / 500);
    return 0;
}
