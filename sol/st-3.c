/*@tests
4
Rahim 78
Ayesha 92
Karim 85
Nila 92
---
1
Solo 50
---
3
A 0
B 0
C 1
@*/
#include <stdio.h>

struct Student { char name[31]; int marks; };

int main(void) {
    int n;
    struct Student s[100];
    scanf("%d", &n);
    double sum = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        scanf("%30s %d", s[i].name, &s[i].marks);
        sum += s[i].marks;
        if (s[i].marks > s[best].marks) best = i;
    }
    printf("%s %d\n%.2f\n", s[best].name, s[best].marks, sum / n);
    return 0;
}
