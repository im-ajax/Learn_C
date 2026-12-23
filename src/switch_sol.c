//@in 7
#include <stdio.h>

int main(void) {
    int m;
    scanf("%d", &m);
    switch (m) {
        case 4: case 5:   printf("Summer\n"); break;
        case 6: case 7:   printf("Monsoon\n"); break;
        case 8: case 9:   printf("Autumn\n"); break;
        case 10: case 11: printf("Late autumn\n"); break;
        case 12: case 1:  printf("Winter\n"); break;
        case 2: case 3:   printf("Spring\n"); break;
        default:          printf("Invalid\n");
    }
    return 0;
}
