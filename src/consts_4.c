#include <stdio.h>

enum Day { SUN, MON, TUE, WED, THU, FRI, SAT };     // 0, 1, 2, … 6
enum Level { LOW = 10, MEDIUM = 20, HIGH = 30 };    // নিজে মান দেওয়া || custom values

int main(void) {
    enum Day today = WED;
    printf("WED = %d\n", today);
    printf("days until SAT = %d\n", SAT - today);

    enum Level v = HIGH;
    printf("HIGH = %d, MEDIUM + LOW = %d\n", v, MEDIUM + LOW);
    return 0;
}
