//@in 2024
#include <stdio.h>

int main(void) {
    int y;
    scanf("%d", &y);
    int div4 = y % 4 == 0;
    int div100 = y % 100 == 0;
    int div400 = y % 400 == 0;
    int leap = (div4 && !div100) || div400;   // এবং, না, অথবা || and, not, or
    printf("%d: div4=%d div100=%d div400=%d -> leap=%d\n", y, div4, div100, div400, leap);
    printf("5 > 3 is %d, 5 == 3 is %d, 5 != 3 is %d\n", 5 > 3, 5 == 3, 5 != 3);
    return 0;
}
