#include <stdio.h>

#define ABS(x) ((x) < 0 ? -(x) : (x))
#define CLAMP(x, lo, hi) ((x) < (lo) ? (lo) : (x) > (hi) ? (hi) : (x))
#define PRINT_INT(x) printf(#x " = %d\n", (x))

int main(void) {
    int t = -17, score = 130;
    PRINT_INT(ABS(t));
    PRINT_INT(CLAMP(score, 0, 100));
    PRINT_INT(CLAMP(-5, 0, 100));
#ifdef VERBOSE
    printf("verbose mode\n");
#endif
    return 0;
}
