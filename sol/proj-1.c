/*@tests
4
Rahim 78 65 90
Ayesha 92 88 95
Karim 55 38 70
Nila 60 60 59
---
3
A 80 80 80
B 79 80 80
C 40 40 40
---
2
D 0 0 0
E 100 100 39
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    while (n--) {
        char name[64];
        int a, b, c;
        scanf("%63s %d %d %d", name, &a, &b, &c);
        int t = a + b + c;
        double avg = t / 3.0;
        const char *g = avg >= 80 ? "A+" : avg >= 70 ? "A" : avg >= 60 ? "B" : avg >= 50 ? "C" : avg >= 40 ? "D" : "F";
        if (a < 40 || b < 40 || c < 40) g = "F";
        printf("%s %d %s\n", name, t, g);
    }
    return 0;
}
