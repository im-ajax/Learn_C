/*@tests
Rahim 70 80 91
---
Nila 100 100 100
---
X 0 0 1
@*/
#include <stdio.h>

struct Student { char name[31]; int m[3]; };

int main(void) {
    struct Student s;
    scanf("%30s %d %d %d", s.name, &s.m[0], &s.m[1], &s.m[2]);
    int t = s.m[0] + s.m[1] + s.m[2];
    printf("%s %d %.2f\n", s.name, t, t / 3.0);
    return 0;
}
