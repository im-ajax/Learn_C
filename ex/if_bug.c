#include <stdio.h>

int main(void) {
    int x;
    scanf("%d", &x);
    if (x > 0);                       // ভুল ; : if এখানেই শেষ!
        printf("positive?\n");        // সবসময় চলে
    if (x = 10)                       // ভুল: == হওয়ার কথা
        printf("x is now %d\n", x);
    return 0;
}
