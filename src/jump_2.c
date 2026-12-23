//@in 4
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {                  // ১. সমকোণী || 1. right triangle
        for (int j = 1; j <= i; j++) printf("*");
        printf("\n");
    }
    printf("\n");
    for (int i = 1; i <= n; i++) {                  // ২. পিরামিড || 2. pyramid
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int j = 1; j <= 2 * i - 1; j++) printf("*");
        printf("\n");
    }
    printf("\n");
    for (int i = 1; i <= n; i++) {                  // ৩. সংখ্যার ত্রিভুজ || 3. number triangle
        for (int j = 1; j <= i; j++) printf("%d ", j);
        printf("\n");
    }
    return 0;
}
