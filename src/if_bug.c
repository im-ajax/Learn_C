//@warn
//@in -5
#include <stdio.h>

int main(void) {
    int x;
    scanf("%d", &x);
    if (x > 0);                       // ভুল ; : if এখানেই শেষ! || stray ; : the if ends here!
        printf("positive?\n");        // সবসময় চলে || always runs
    if (x = 10)                       // ভুল: == হওয়ার কথা || bug: should be ==
        printf("x is now %d\n", x);
    return 0;
}
