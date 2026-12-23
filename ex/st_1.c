#include <stdio.h>
#include <string.h>

struct Student {             // নকশা
    char name[30];
    int roll;
    double gpa;
};                           // ; ভুলবেন না!

int main(void) {
    struct Student a = {"Rahim", 7, 3.75};    // ক্রমানুসারে মান
    struct Student b;
    strcpy(b.name, "Ayesha");                 // char অ্যারে: strcpy
    b.roll = 12;
    b.gpa = 3.9;

    printf("%s (roll %d): %.2f\n", a.name, a.roll, a.gpa);
    printf("%s (roll %d): %.2f\n", b.name, b.roll, b.gpa);

    struct Student c = a;                     // পুরো কপি
    c.roll = 99;
    printf("a.roll = %d, c.roll = %d\n", a.roll, c.roll);
    printf("sizeof(struct Student) = %zu\n", sizeof(struct Student));
    return 0;
}
