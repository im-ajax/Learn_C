#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {             // শর্ত সত্য হলে
        printf("%d is even\n", n);
    } else {                      // নইলে
        printf("%d is odd\n", n);
    }
    if (n > 100) {                // else ছাড়াও if চলে
        printf("and it is big\n");
    }
    return 0;
}
