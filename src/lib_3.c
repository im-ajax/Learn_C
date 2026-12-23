#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int roll(void) { return 1 + rand() % 6; }   // 1..6

int main(void) {
    srand(42);                              // নির্দিষ্ট বীজ: প্রতিবার একই || a fixed seed: the same every time
    printf("seed 42: ");
    for (int i = 0; i < 8; i++) printf("%d ", roll());
    srand(42);
    printf("\nagain:   ");
    for (int i = 0; i < 8; i++) printf("%d ", roll());

    int count[7] = {0};
    srand((unsigned)time(NULL));            // প্রতি রানে আলাদা || different every run
    for (int i = 0; i < 60000; i++) count[roll()]++;
    printf("\n60000 rolls:");
    for (int f = 1; f <= 6; f++) printf(" %d:%s", f, abs(count[f] - 10000) < 400 ? "~10000" : "odd!");
    printf("\nRAND_MAX = %d\n", RAND_MAX);
    return 0;
}
