//@in 472
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a = n / 100, b = n / 10 % 10, c = n % 10;   // তিনটি অঙ্ক || the three digits
    int rev = c * 100 + b * 10 + a;
    printf("%d\n", rev);
    printf("%s\n", rev == n ? "yes" : "no");
    return 0;
}
