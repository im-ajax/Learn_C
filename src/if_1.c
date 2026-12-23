//@in 7
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {             // শর্ত সত্য হলে || if the condition is true
        printf("%d is even\n", n);
    } else {                      // নইলে || otherwise
        printf("%d is odd\n", n);
    }
    if (n > 100) {                // else ছাড়াও if চলে || an if without else is fine too
        printf("and it is big\n");
    }
    return 0;
}
