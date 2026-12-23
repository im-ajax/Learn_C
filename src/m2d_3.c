#include <stdio.h>

int main(void) {
    int A[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int B[3][2] = {{7, 8}, {9, 10}, {11, 12}};
    int C[2][2] = {{0}};                       // শুরুতে সব 0 || all zero at first
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            for (int k = 0; k < 3; k++)
                C[i][j] += A[i][k] * B[k][j];  // সারি × কলাম || row × column
    for (int i = 0; i < 2; i++)
        printf("%d %d\n", C[i][0], C[i][1]);
    return 0;
}
