//@warn
#include <stdio.h>

int main(void) {
    int sum;                  // ভুল: মান দেওয়া হয়নি! || bug: never given a value!
    sum = sum + 10;           // আবর্জনা + 10 = আবর্জনা || garbage + 10 = garbage
    printf("sum = %d\n", sum);
    return 0;
}
