#include <stdio.h>

/* এটা একাধিক লাইনের কমেন্ট। || This is a multi-line comment.
   কম্পাইলার এর ভেতরের কিছুই পড়ে না। || The compiler skips everything inside it. */

int main(void) {
    // এক লাইনের কমেন্ট || a one-line comment
    printf("Comments are not printed.\n");  // কোডের পাশেও কমেন্ট দেওয়া যায় || a comment can follow code
    // printf("This line is switched off.\n");
    return 0;
}
