//@warn
//@in 21
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", n);           // ভুল: & নেই! || bug: no &!
    printf("%d\n", n * 2);
    return 0;
}
