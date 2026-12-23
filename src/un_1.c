#include <stdio.h>

enum Light { RED, GREEN, YELLOW };       // 0, 1, 2

const char *name(enum Light l) {
    switch (l) {                          // সব মান ধরা হয়েছে || every value handled
        case RED:    return "RED";
        case GREEN:  return "GREEN";
        case YELLOW: return "YELLOW";
    }
    return "?";
}

enum Light next(enum Light l) {
    switch (l) {
        case RED:    return GREEN;
        case GREEN:  return YELLOW;
        case YELLOW: return RED;
    }
    return RED;
}

int main(void) {
    enum Light l = RED;
    for (int step = 0; step < 5; step++) {
        printf("step %d: %s\n", step, name(l));
        l = next(l);
    }
    return 0;
}
