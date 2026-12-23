#include <stdio.h>

int square(int x) {              // int নেয়, int ফেরত দেয় || takes an int, returns an int
    return x * x;
}

int max(int a, int b) {          // দুটো প্যারামিটার || two parameters
    if (a > b) return a;
    return b;
}

int main(void) {
    printf("square(7) = %d\n", square(7));
    int a = 4;
    int b = square(a + 1);       // আর্গুমেন্ট আগে হিসাব হয়: 5 || the argument is computed first: 5
    printf("square(a + 1) = %d\n", b);
    printf("max(12, 30) = %d\n", max(12, 30));
    printf("max of three = %d\n", max(max(8, 3), 6));   // ফাংশনের ভেতরে ফাংশন || a call inside a call
    return 0;
}
