#include <stdio.h>

#define SECONDS_PER_MINUTE 60
#define MINUTES_PER_HOUR 60
#define HOURS_PER_DAY 24

enum Size { SMALL = 1, MEDIUM = 3, LARGE = 5 };

int main(void) {
    long week = 7L * HOURS_PER_DAY * MINUTES_PER_HOUR * SECONDS_PER_MINUTE;
    printf("Seconds in a week: %ld\n", week);
    printf("MEDIUM + LARGE = %d\n", MEDIUM + LARGE);
    return 0;
}
