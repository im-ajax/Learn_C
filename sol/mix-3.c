/*@tests
1234
---
0
---
100000
---
999999
---
13
---
70015
@*/
#include <stdio.h>

const char *ones[] = {"", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
    "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"};
const char *tens[] = {"", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"};
int first = 1;

void word(const char *w) { printf(first ? "%s" : " %s", w); first = 0; }

void upto999(int n) {
    if (n >= 100) { word(ones[n / 100]); word("hundred"); n %= 100; }
    if (n >= 20) { word(tens[n / 10]); n %= 10; }
    if (n > 0) word(ones[n]);
}

int main(void) {
    int n;
    scanf("%d", &n);
    if (n == 0) { printf("zero\n"); return 0; }
    if (n >= 1000) { upto999(n / 1000); word("thousand"); }
    upto999(n % 1000);
    printf("\n");
    return 0;
}
