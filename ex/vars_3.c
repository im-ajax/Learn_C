#include <stdio.h>

int main(void) {
    int sum;                  // ভুল: মান দেওয়া হয়নি!
    sum = sum + 10;           // আবর্জনা + 10 = আবর্জনা
    printf("sum = %d\n", sum);
    return 0;
}
