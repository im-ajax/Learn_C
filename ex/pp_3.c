#include <stdio.h>

// #define DEBUG     // কমেন্ট খুললে (বা gcc -DDEBUG) ডিবাগ লাইন চালু

#ifdef DEBUG
  #define LOG(...) fprintf(stderr, "[debug] " __VA_ARGS__)
#else
  #define LOG(...) ((void)0)                   // কিছুই না
#endif

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        sum += i;
        LOG("i = %d, sum = %d\n", i, sum);
    }
    printf("sum = %d\n", sum);
#if 0
    printf("this code is switched off\n");    // কম্পাইলার কখনো দেখে না
#endif
    return 0;
}
