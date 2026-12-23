/*@tests
5 5
.....
..#..
..#..
..#..
.....
---
4 4
....
.##.
.##.
....
---
3 3
###
###
###
---
1 1
#
@*/
#include <stdio.h>

int R, C;
char g[50][51], nx[50][51];

int main(void) {
    scanf("%d %d", &R, &C);
    for (int i = 0; i < R; i++) scanf("%50s", g[i]);
    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            int cnt = 0;
            for (int di = -1; di <= 1; di++)
                for (int dj = -1; dj <= 1; dj++) {
                    if (!di && !dj) continue;
                    int a = i + di, b = j + dj;
                    if (a >= 0 && a < R && b >= 0 && b < C && g[a][b] == '#') cnt++;
                }
            nx[i][j] = (g[i][j] == '#') ? ((cnt == 2 || cnt == 3) ? '#' : '.') : (cnt == 3 ? '#' : '.');
        }
        nx[i][C] = '\0';
    }
    for (int i = 0; i < R; i++) printf("%s\n", nx[i]);
    return 0;
}
