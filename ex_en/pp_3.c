#include <stdio.h>

// uncomment (or gcc -DDEBUG) to turn debug lines on

#ifdef DEBUG
  #define LOG(...) fprintf(stderr, "[debug] " __VA_ARGS__)
#else
  #define LOG(...) ((void)0)                   // nothing at all
#endif

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        sum += i;
        LOG("i = %d, sum = %d\n", i, sum);
    }
    printf("sum = %d\n", sum);
#if 0
    printf("this code is switched off\n");    // the compiler never sees this
#endif
    return 0;
}
