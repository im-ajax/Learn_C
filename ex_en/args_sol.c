#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int run(int argc, char *argv[]) {
    int times = 1, i = 1;
    if (i + 1 < argc && strcmp(argv[i], "-n") == 0) { times = atoi(argv[i + 1]); i += 2; }
    if (i >= argc) { fprintf(stderr, "usage: %s [-n N] NAME\n", argv[0]); return 1; }
    for (int t = 0; t < times; t++) printf("Hello, %s!\n", argv[i]);
    return 0;
}

int main(void) {
    char *sample[] = {"greet", "-n", "3", "Rahim", NULL};
    int code = run(4, sample);
    char *bad[] = {"greet", NULL};
    int code2 = run(1, bad);
    printf("exit codes: %d %d\n", code, code2);
    return 0;
}
