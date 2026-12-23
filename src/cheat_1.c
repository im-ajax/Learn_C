//@in 3 Cody
#include <stdio.h>          // printf, scanf, fopen
#include <stdlib.h>         // malloc, free, qsort
#include <string.h>         // strlen, strcmp, strcpy

#define MAX 100             // ধ্রুবক || a constant
typedef struct { char name[20]; int age; } Person;    // নিজের টাইপ || your own type

int counter = 0;            // গ্লোবাল (কম ব্যবহার করুন) || a global (use sparingly)

int square(int x) { return x * x; }                   // ফাংশন || a function
void twice(int *p) { *p *= 2; }                       // পয়েন্টার দিয়ে বদল || change through a pointer

int main(void) {
    int n;                                            // ভেরিয়েবল || variables
    char word[20];
    if (scanf("%d %19s", &n, word) != 2) return 1;    // ইনপুট যাচাইসহ || input, checked

    if (n > 0) printf("positive\n");                  // if-else
    else printf("not positive\n");

    for (int i = 1; i <= n; i++) printf("%d ", square(i));   // for লুপ || a for loop
    printf("\n");

    switch (n % 3) {                                  // switch
        case 0: printf("multiple of 3\n"); break;
        default: printf("remainder %d\n", n % 3);
    }

    int a[MAX] = {0};                                 // অ্যারে || an array
    a[0] = 21; twice(&a[0]);
    printf("a[0] = %d, word has %zu letters\n", a[0], strlen(word));

    Person p = {"Mina", 12};                          // struct
    printf("%s is %d\n", p.name, p.age);

    int *dyn = malloc(n * sizeof *dyn);               // ডাইনামিক মেমরি || dynamic memory
    if (!dyn) return 1;
    for (int i = 0; i < n; i++) dyn[i] = i * 10;
    printf("dyn[n-1] = %d\n", dyn[n - 1]);
    free(dyn);

    FILE *f = fopen("note.txt", "w");                 // ফাইল || a file
    if (f) { fprintf(f, "hello %s\n", word); fclose(f); }
    counter++;
    printf("done (%d)\n", counter);
    return 0;
}
