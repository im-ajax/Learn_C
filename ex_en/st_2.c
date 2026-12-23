#include <stdio.h>

struct Student {
    char name[30];
    int marks;
};

int main(void) {
    int n;
    struct Student cls[100];                  // an array of structs
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%29s %d", cls[i].name, &cls[i].marks);

    int best = 0;
    double sum = 0;
    for (int i = 0; i < n; i++) {
        sum += cls[i].marks;
        if (cls[i].marks > cls[best].marks) best = i;   // ties keep the earlier one
    }
    printf("Topper: %s with %d\n", cls[best].name, cls[best].marks);
    printf("Average: %.2f\n", sum / n);
    return 0;
}
