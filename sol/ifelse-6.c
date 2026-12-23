/*@tests
50
---
100
---
250
---
300
---
301
---
320
---
0
---
1000000
@*/
#include <stdio.h>

int main(void) {
    long long u;
    scanf("%lld", &u);
    double bill;
    if (u <= 100) bill = u * 5;
    else if (u <= 200) bill = 500 + (u - 100) * 7;
    else if (u <= 300) bill = 1200 + (u - 200) * 10;
    else bill = 2200 + (u - 300) * 12.0;
    if (bill > 2000) bill *= 1.05;             // ৫% সারচার্জ || 5% surcharge
    printf("%.2f\n", bill);
    return 0;
}
