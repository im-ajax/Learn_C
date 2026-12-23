#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int day, month, year; } Date;          // typedef: পরে শুধু Date || typedef: then just Date
typedef struct { char name[20]; Date birth; } Person;   // struct-এর ভেতরে struct || a struct inside a struct

int older(const void *x, const void *y) {
    const Person *a = x, *b = y;
    if (a->birth.year != b->birth.year) return a->birth.year - b->birth.year;
    if (a->birth.month != b->birth.month) return a->birth.month - b->birth.month;
    return a->birth.day - b->birth.day;
}

int main(void) {
    Person p[] = {{"Nila", {5, 3, 2004}}, {"Rahim", {12, 8, 2001}}, {"Karim", {1, 1, 2004}}};
    int n = sizeof p / sizeof p[0];
    qsort(p, n, sizeof p[0], older);                   // জন্মতারিখে সাজানো || sorted by birth date
    for (int i = 0; i < n; i++)
        printf("%-6s %02d/%02d/%d\n", p[i].name, p[i].birth.day, p[i].birth.month, p[i].birth.year);
    return 0;
}
