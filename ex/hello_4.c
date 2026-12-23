/* ১. ডকুমেন্টেশন: প্রোগ্রাম কী করে || 1. Documentation: what the program does
   Program : Area of a circle
   Author  : Cody */

// ২. প্রিপ্রসেসর নির্দেশ
#include <stdio.h>
#define PI 3.14159

// ৩. গ্লোবাল ঘোষণা
double area(double r);   // ফাংশনের প্রোটোটাইপ

// ৪. main ফাংশন
int main(void) {
    double r = 2.0;                  // লোকাল ভেরিয়েবল
    printf("Area = %.2f\n", area(r));
    return 0;
}

// ৫. অন্যান্য ফাংশন
double area(double r) {
    return PI * r * r;
}
