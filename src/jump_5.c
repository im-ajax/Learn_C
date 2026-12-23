//@in 24
#include <stdio.h>

int main(void) {
    int target;
    scanf("%d", &target);
    for (int a = 1; a <= 10; a++) {
        for (int b = 1; b <= 10; b++) {
            if (a * b == target) {
                printf("found: %d x %d = %d\n", a, b, target);
                goto done;                   // দুই লুপ থেকে একসাথে বের হওয়া || leave both loops at once
            }
        }
    }
    printf("not found\n");
done:
    printf("end\n");
    return 0;
}
