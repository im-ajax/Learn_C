#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 2; i <= n; i++) {
        int isPrime = 1;                    // ফ্ল্যাগ: ধরে নিই মৌলিক
        for (int j = 2; j * j <= i; j++) {
            if (i % j == 0) {
                isPrime = 0;                // ভাজক পাওয়া গেল
                break;
            }
        }
        if (isPrime) printf("%d ", i);
    }
    printf("\n");
    return 0;
}
