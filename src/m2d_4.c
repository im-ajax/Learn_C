//@in 4 5
//@in .#...
//@in ..#..
//@in ###..
//@in .....
#include <stdio.h>

int R, C;
char g[50][51];                    // প্রতিটি সারি একটা স্ট্রিং || each row is a string

int neighbours(int r, int c) {
    int cnt = 0;
    for (int dr = -1; dr <= 1; dr++)
        for (int dc = -1; dc <= 1; dc++) {
            if (dr == 0 && dc == 0) continue;            // নিজেকে বাদ || skip itself
            int nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] == '#') cnt++;   // সীমা যাচাই আগে || bounds first
        }
    return cnt;
}

int main(void) {
    scanf("%d %d", &R, &C);
    for (int i = 0; i < R; i++) scanf("%50s", g[i]);
    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) printf("%d", neighbours(i, j));
        printf("\n");
    }
    return 0;
}
