//@in on 0
//@in on 3
//@in flip 7
//@in show
//@in off 0
//@in show
#include <stdio.h>
#include <string.h>

int main(void) {
    unsigned char p = 0;
    char cmd[10];
    int k;
    while (scanf("%9s", cmd) == 1) {
        if (strcmp(cmd, "show") == 0) {
            for (int b = 7; b >= 0; b--) putchar((p >> b) & 1 ? '1' : '0');
            printf("  (%d on)\n", __builtin_popcount(p));
            continue;
        }
        if (scanf("%d", &k) != 1 || k < 0 || k > 7) break;
        if (strcmp(cmd, "on") == 0) p |= 1u << k;
        else if (strcmp(cmd, "off") == 0) p &= ~(1u << k);
        else if (strcmp(cmd, "flip") == 0) p ^= 1u << k;
    }
    return 0;
}
