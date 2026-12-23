#include <stdio.h>

int main(void) {
    float f = 1.0f / 3;
    double d = 1.0 / 3;
    printf("float : %.20f\n", f);     // ~৭ অঙ্ক পর্যন্ত ঠিক || correct to ~7 digits
    printf("double: %.20f\n", d);     // ~১৫-১৬ অঙ্ক পর্যন্ত ঠিক || correct to ~15-16 digits

    double x = 0.1 + 0.2;
    printf("0.1 + 0.2 = %.17f\n", x);
    printf("equal to 0.3? %d\n", x == 0.3);   // 0 মানে না! || 0 means no!

    printf("%%f  : %f\n", 1234.5678);   // ডিফল্ট ৬ ঘর || 6 places by default
    printf("%%.1f: %.1f\n", 1234.5678);
    printf("%%e  : %e\n", 1234.5678);   // বৈজ্ঞানিক রূপ || scientific form
    return 0;
}
