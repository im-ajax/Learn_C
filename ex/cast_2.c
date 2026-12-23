#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int sum = a + b + c;

    double wrong1 = sum / 3;              // int ভাগ, তারপর double
    double wrong2 = (double)(sum / 3);    // একই ভুল
    double right1 = (double)sum / 3;      // কাস্ট আগে
    double right2 = sum / 3.0;            // 3.0 double

    printf("sum = %d\n", sum);
    printf("%.2f %.2f %.2f %.2f\n", wrong1, wrong2, right1, right2);
    return 0;
}
