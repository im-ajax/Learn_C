#include <stdio.h>

int main(void) {
    const char *fruit[] = {"apple", "mango", "banana"};
    int n = 3;
    for (unsigned mask = 0; mask < (1u << n); mask++) {     // 2^n টি উপসেট || 2^n subsets
        printf("mask %u = {", mask);
        int first = 1;
        for (int i = 0; i < n; i++)
            if (mask & (1u << i)) {                          // i-তম ফল আছে? || is fruit i in?
                printf(first ? "%s" : ", %s", fruit[i]);
                first = 0;
            }
        printf("}  (%d items)\n", __builtin_popcount(mask));
    }
    return 0;
}
