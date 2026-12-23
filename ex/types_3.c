#include <stdio.h>

int main(void) {
    float f = 1.0f / 3;
    double d = 1.0 / 3;
    printf("float : %.20f\n", f);     // ~৭ অঙ্ক পর্যন্ত ঠিক
    printf("double: %.20f\n", d);     // ~১৫-১৬ অঙ্ক পর্যন্ত ঠিক

    double x = 0.1 + 0.2;
    printf("0.1 + 0.2 = %.17f\n", x);
    printf("equal to 0.3? %d\n", x == 0.3);   // 0 মানে না!

    printf("%%f  : %f\n", 1234.5678);   // ডিফল্ট ৬ ঘর
    printf("%%.1f: %.1f\n", 1234.5678);
    printf("%%e  : %e\n", 1234.5678);   // বৈজ্ঞানিক রূপ
    return 0;
}
