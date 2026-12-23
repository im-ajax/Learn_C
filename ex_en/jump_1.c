#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {          // rows
        for (int j = 1; j <= 5; j++) {      // columns
            printf("%4d", i * j);
        }
        printf("\n");                       // new line after each row
    }
    return 0;
}
