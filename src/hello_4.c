/* ১. ডকুমেন্টেশন: প্রোগ্রাম কী করে || 1. Documentation: what the program does
   Program : Area of a circle
   Author  : Cody */

// ২. প্রিপ্রসেসর নির্দেশ || 2. Preprocessor directives
#include <stdio.h>
#define PI 3.14159

// ৩. গ্লোবাল ঘোষণা || 3. Global declarations
double area(double r);   // ফাংশনের প্রোটোটাইপ || a function prototype

// ৪. main ফাংশন || 4. The main function
int main(void) {
    double r = 2.0;                  // লোকাল ভেরিয়েবল || a local variable
    printf("Area = %.2f\n", area(r));
    return 0;
}

// ৫. অন্যান্য ফাংশন || 5. Other functions
double area(double r) {
    return PI * r * r;
}
