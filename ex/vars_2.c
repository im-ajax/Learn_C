#include <stdio.h>

int main(void) {
    int a = 10, b = 25;       // একসাথে দুটো ঘোষণা
    int total;                // এখনো মান নেই

    total = a + b;            // ডানদিক হিসাব করে বাঁয়ে রাখা
    printf("total = %d\n", total);

    total = total * 2;        // পুরনো মান দিয়েই নতুন মান
    printf("doubled = %d\n", total);

    // অদলবদল: তৃতীয় একটা বাক্স লাগে
    int tmp = a;
    a = b;
    b = tmp;
    printf("after swap: a = %d, b = %d\n", a, b);
    return 0;
}
