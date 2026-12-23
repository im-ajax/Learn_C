//@in 2024 31
#include <stdio.h>

int main(void) {
    int y, t;
    scanf("%d %d", &y, &t);
    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0)
        printf("%d is a leap year\n", y);
    else
        printf("%d is not a leap year\n", y);

    if (t < 0) printf("Freezing\n");
    else if (t <= 15) printf("Cold\n");
    else if (t <= 25) printf("Pleasant\n");
    else if (t <= 35) printf("Warm\n");
    else printf("Hot\n");
    return 0;
}
