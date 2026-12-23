//@in -5
//@in 150
//@in 42
#include <stdio.h>

int main(void) {
    int age;
    do {
        printf("Enter an age (0-120): ");
        scanf("%d", &age);
        if (age < 0 || age > 120) printf("Invalid, try again.\n");
    } while (age < 0 || age > 120);    // সঠিক না হওয়া পর্যন্ত || until it is valid
    printf("OK, age = %d\n", age);
    return 0;
}
