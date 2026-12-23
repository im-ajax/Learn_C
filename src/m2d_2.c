#include <stdio.h>

#define N 3

int main(void) {
    int m[N][N] = {{2, 7, 6}, {9, 5, 1}, {4, 3, 8}};
    int t[N][N];
    int d1 = 0, d2 = 0;
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            t[j][i] = m[i][j];                   // সারি ↔ কলাম || row ↔ column
            if (i == j) d1 += m[i][j];           // প্রধান কর্ণ || main diagonal
            if (i + j == N - 1) d2 += m[i][j];   // বিপরীত কর্ণ || anti-diagonal
        }
    }
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) printf("%d ", t[i][j]);
        printf("\n");
    }
    printf("diagonals: %d and %d\n", d1, d2);
    return 0;
}
