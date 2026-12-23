#include <stdio.h>

int main(void) {
    int before = 111;
    int a[3] = {1, 2, 3};
    int after = 222;
    for (int i = 0; i <= 3; i++) {   // bug: i = 3 is out of bounds
        a[i] = 0;
    }
    printf("before = %d, after = %d\n", before, after);   // one of them may be ruined
    return 0;
}
