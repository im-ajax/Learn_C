/*@tests
3 3
1 2 3
4 5 6
7 8 9
---
3 4
1 2 3 4
5 6 7 8
9 10 11 12
---
1 1
5
---
4 1
1
2
3
4
---
2 3
1 2 3
4 5 6
@*/
#include <stdio.h>

int m[50][50];

int main(void) {
    int r, c, first = 1;
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) scanf("%d", &m[i][j]);
    int top = 0, bottom = r - 1, left = 0, right = c - 1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) { printf(first ? "%d" : " %d", m[top][j]); first = 0; }
        top++;
        for (int i = top; i <= bottom; i++) printf(" %d", m[i][right]);
        right--;
        if (top <= bottom) { for (int j = right; j >= left; j--) printf(" %d", m[bottom][j]); bottom--; }
        if (left <= right) { for (int i = bottom; i >= top; i--) printf(" %d", m[i][left]); left++; }
    }
    printf("\n");
    return 0;
}
