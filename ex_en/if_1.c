#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {             // if the condition is true
        printf("%d is even\n", n);
    } else {                      // otherwise
        printf("%d is odd\n", n);
    }
    if (n > 100) {                // an if without else is fine too
        printf("and it is big\n");
    }
    return 0;
}
