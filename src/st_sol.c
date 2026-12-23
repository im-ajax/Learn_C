//@in Matilda Dahl 1988 350
//@in Hamlet Shakespeare 1603 220
//@in Gitanjali Tagore 1910 180
#include <stdio.h>

struct Book { char title[50]; char author[30]; int year; double price; };

void discount(struct Book *b, double pct) { b->price *= (1 - pct / 100); }

int main(void) {
    struct Book b[3];
    double total = 0;
    int oldest = 0;
    for (int i = 0; i < 3; i++) {
        scanf("%49s %29s %d %lf", b[i].title, b[i].author, &b[i].year, &b[i].price);
        total += b[i].price;
        if (b[i].year < b[oldest].year) oldest = i;
    }
    printf("Oldest: %s by %s (%d)\n", b[oldest].title, b[oldest].author, b[oldest].year);
    printf("Total: %.2f\n", total);
    for (int i = 0; i < 3; i++) {
        discount(&b[i], 10);
        printf("%s now %.2f\n", b[i].title, b[i].price);
    }
    return 0;
}
