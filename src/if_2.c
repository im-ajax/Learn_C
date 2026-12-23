//@in 73
#include <stdio.h>

int main(void) {
    int m;
    scanf("%d", &m);
    if (m < 0 || m > 100) {
        printf("Invalid marks\n");
    } else if (m >= 80) {         // বড় সীমা আগে || highest limit first
        printf("A+\n");
    } else if (m >= 70) {         // এখানে আসা মানে m < 80 || reaching here means m < 80
        printf("A\n");
    } else if (m >= 60) {
        printf("A-\n");
    } else if (m >= 50) {
        printf("B\n");
    } else if (m >= 40) {
        printf("C\n");
    } else if (m >= 33) {
        printf("D\n");
    } else {
        printf("F\n");
    }
    return 0;
}
