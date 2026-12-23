//@args 10 20 x7 30
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    long sum = 0;
    for (int i = 1; i < argc; i++) {
        char *end;
        long v = strtol(argv[i], &end, 10);      // end: কোথায় থামল || end: where it stopped
        if (*end != '\0' || end == argv[i]) {
            fprintf(stderr, "skipping \"%s\": not a number\n", argv[i]);
            continue;
        }
        sum += v;
    }
    printf("sum = %ld\n", sum);
    return 0;
}
