#include <stdio.h>

typedef enum { CIRCLE, RECT, TRIANGLE } Kind;

typedef struct {
    Kind kind;                         // ট্যাগ: কোনটা সক্রিয় || the tag: which one is active
    union {
        struct { double r; } c;
        struct { double w, h; } rect;
        struct { double b, h; } tri;
    } u;
} Shape;

double area(const Shape *s) {
    switch (s->kind) {
        case CIRCLE:   return 3.14159265358979 * s->u.c.r * s->u.c.r;
        case RECT:     return s->u.rect.w * s->u.rect.h;
        case TRIANGLE: return 0.5 * s->u.tri.b * s->u.tri.h;
    }
    return 0;
}

int main(void) {
    Shape list[3] = {
        {CIRCLE, .u.c = {1.0}},
        {RECT, .u.rect = {2.0, 3.0}},
        {TRIANGLE, .u.tri = {4.0, 5.0}}
    };
    for (int i = 0; i < 3; i++) printf("shape %d area = %.2f\n", i, area(&list[i]));
    printf("sizeof(Shape) = %zu\n", sizeof(Shape));
    return 0;
}
