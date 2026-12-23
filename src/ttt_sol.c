//@in 5 1 9 3 2 7 8
#include <stdio.h>

char b[3][3];

void show(void) {
    for (int r = 0; r < 3; r++) printf(" %c | %c | %c\n%s", b[r][0], b[r][1], b[r][2], r < 2 ? "---+---+---\n" : "");
}

char winner(void) {
    for (int i = 0; i < 3; i++) {
        if (b[i][0] != ' ' && b[i][0] == b[i][1] && b[i][1] == b[i][2]) return b[i][0];
        if (b[0][i] != ' ' && b[0][i] == b[1][i] && b[1][i] == b[2][i]) return b[0][i];
    }
    if (b[1][1] != ' ' && ((b[0][0] == b[1][1] && b[1][1] == b[2][2]) || (b[0][2] == b[1][1] && b[1][1] == b[2][0]))) return b[1][1];
    return 0;
}

int main(void) {
    for (int r = 0; r < 3; r++) for (int c = 0; c < 3; c++) b[r][c] = ' ';
    char who = 'X';
    int moves = 0, cell;
    while (moves < 9 && scanf("%d", &cell) == 1) {
        if (cell < 1 || cell > 9 || b[(cell - 1) / 3][(cell - 1) % 3] != ' ') { printf("bad move %d\n", cell); continue; }
        b[(cell - 1) / 3][(cell - 1) % 3] = who;
        moves++;
        printf("%c plays %d\n", who, cell);
        show();
        if (winner()) { printf("%c wins!\n", who); return 0; }
        who = who == 'X' ? 'O' : 'X';
    }
    printf(moves == 9 ? "draw\n" : "game not finished\n");
    return 0;
}
