#include <stdio.h>

int main(void) {
    int age;
    char ans;
    char name[20];

    scanf("%d", &age);
    scanf(" %c", &ans);       // স্পেস আগের Enter এড়ায়
    scanf("%19s", name);      // অ্যারে: & নেই; সর্বোচ্চ ১৯ অক্ষর

    printf("age=%d ans=%c name=%s\n", age, ans, name);   // %s শুধু প্রথম শব্দ পড়েছে
    return 0;
}
