//@in 25
//@in Y
//@in Rahim Uddin
#include <stdio.h>

int main(void) {
    int age;
    char ans;
    char name[20];

    scanf("%d", &age);
    scanf(" %c", &ans);       // স্পেস আগের Enter এড়ায় || the space skips the leftover Enter
    scanf("%19s", name);      // অ্যারে: & নেই; সর্বোচ্চ ১৯ অক্ষর || an array: no &; at most 19 chars

    printf("age=%d ans=%c name=%s\n", age, ans, name);   // %s শুধু প্রথম শব্দ পড়েছে || %s read only the first word
    return 0;
}
