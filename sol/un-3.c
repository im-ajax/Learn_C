/*@tests
3
C 1
R 2 3
T 4 5
---
1
R 0.5 0.5
---
2
C 10
T 3 3
@*/
#include <stdio.h>

typedef enum { CIRCLE, RECT, TRIANGLE } Kind;
typedef struct {
    Kind kind;
    union { double r; struct { double a, b; } two; } u;
} Shape;

double area(const Shape *s) {
    switch (s->kind) {
        case CIRCLE: return 3.14159265358979 * s->u.r * s->u.r;
        case RECT: return s->u.two.a * s->u.two.b;
        case TRIANGLE: return 0.5 * s->u.two.a * s->u.two.b;
    }
    return 0;
}

int main(void) {
    int n;
    scanf("%d", &n);
    double total = 0;
    for (int i = 0; i < n; i++) {
        char c;
        Shape s;
        scanf(" %c", &c);
        if (c == 'C') { s.kind = CIRCLE; scanf("%lf", &s.u.r); }
        else { s.kind = c == 'R' ? RECT : TRIANGLE; scanf("%lf %lf", &s.u.two.a, &s.u.two.b); }
        double a = area(&s);
        total += a;
        printf("%.2f\n", a);
    }
    printf("%.2f\n", total);
    return 0;
}
