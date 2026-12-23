#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {          // সারি || rows
        for (int j = 1; j <= 5; j++) {      // কলাম || columns
            printf("%4d", i * j);
        }
        printf("\n");                       // সারি শেষে নতুন লাইন || new line after each row
    }
    return 0;
}
