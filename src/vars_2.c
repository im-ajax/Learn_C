#include <stdio.h>

int main(void) {
    int a = 10, b = 25;       // একসাথে দুটো ঘোষণা || two declarations at once
    int total;                // এখনো মান নেই || no value yet

    total = a + b;            // ডানদিক হিসাব করে বাঁয়ে রাখা || compute the right side, store on the left
    printf("total = %d\n", total);

    total = total * 2;        // পুরনো মান দিয়েই নতুন মান || the new value uses the old one
    printf("doubled = %d\n", total);

    // অদলবদল: তৃতীয় একটা বাক্স লাগে || swapping needs a third box
    int tmp = a;
    a = b;
    b = tmp;
    printf("after swap: a = %d, b = %d\n", a, b);
    return 0;
}
