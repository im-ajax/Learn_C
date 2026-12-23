//@in 12 47
#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    int big = (a > b) ? a : b;
    int small = (a < b) ? a : b;
    printf("max = %d, min = %d\n", big, small);
    printf("%d is %s\n", a, (a % 2 == 0) ? "even" : "odd");
    printf("%d is %s\n", b, (b % 2 == 0) ? "even" : "odd");
    return 0;
}
