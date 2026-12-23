#include <stdio.h>

int main(void) {
    int m[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    for (int i = 0; i < 3; i++) {            // rows
        int rowSum = 0;
        for (int j = 0; j < 4; j++) {        // columns
            printf("%4d", m[i][j]);
            rowSum += m[i][j];
        }
        printf("  | %d\n", rowSum);
    }
    printf("----------------\n");
    for (int j = 0; j < 4; j++) {            // column sums: outer loop over j
        int colSum = 0;
        for (int i = 0; i < 3; i++) colSum += m[i][j];
        printf("%4d", colSum);
    }
    printf("\n");
    return 0;
}
