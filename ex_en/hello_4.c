/* ১. ডকুমেন্টেশন: প্রোগ্রাম কী করে || 1. Documentation: what the program does
   Program : Area of a circle
   Author  : Cody */

// 2. Preprocessor directives
#include <stdio.h>
#define PI 3.14159

// 3. Global declarations
double area(double r);   // a function prototype

// 4. The main function
int main(void) {
    double r = 2.0;                  // a local variable
    printf("Area = %.2f\n", area(r));
    return 0;
}

// 5. Other functions
double area(double r) {
    return PI * r * r;
}
