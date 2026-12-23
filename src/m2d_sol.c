//@in 1 2 3
//@in 2 9 4
//@in 3 4 5
#include <stdio.h>

int main(void) {
    int m[3][3];
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++) scanf("%d", &m[i][j]);
    int sym = 1, bi = 0, bj = 0;
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++) {
            if (m[i][j] != m[j][i]) sym = 0;
            if (m[i][j] > m[bi][bj]) { bi = i; bj = j; }
        }
    printf("symmetric: %s\n", sym ? "yes" : "no");
    printf("largest %d at row %d, column %d\n", m[bi][bj], bi, bj);
    return 0;
}
