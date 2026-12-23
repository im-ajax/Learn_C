/*@tests
2026 2
---
2024 2
---
1900 2
---
2000 12
---
2023 10
@*/
#include <stdio.h>

int dow(int y, int m, int d) {                  // Sakamoto: 0 = Sunday
    static const int t[] = {0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4};
    if (m < 3) y--;
    return (y + y / 4 - y / 100 + y / 400 + t[m - 1] + d) % 7;
}

int main(void) {
    int y, m;
    scanf("%d %d", &y, &m);
    int days[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    int leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
    int nd = days[m - 1] + (m == 2 && leap);
    printf("Su Mo Tu We Th Fr Sa\n");
    int col = dow(y, m, 1);
    for (int i = 0; i < col; i++) printf("   ");
    for (int d = 1; d <= nd; d++) {
        printf("%2d", d);
        if (++col == 7 || d == nd) { printf("\n"); col = 0; }
        else printf(" ");
    }
    return 0;
}
