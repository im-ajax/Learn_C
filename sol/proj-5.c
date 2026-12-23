/*@tests
6
in pen 10 5
in pen 10 7
out pen 5 10
in book 2 100
out book 3 150
out pen 15 8
---
3
out cup 1 5
in cup 3 2.5
out cup 1 4
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct It { char name[24]; long long qty; double cost; };   // cost = total cost of current stock
static struct It it[505];
static int n = 0;

int get(const char *s) {
    for (int i = 0; i < n; i++) if (strcmp(it[i].name, s) == 0) return i;
    strcpy(it[n].name, s); it[n].qty = 0; it[n].cost = 0;
    return n++;
}
int cmp(const void *a, const void *b) { return strcmp(((const struct It *)a)->name, ((const struct It *)b)->name); }

int main(void) {
    int q;
    double profit = 0;
    scanf("%d", &q);
    while (q--) {
        char op[8], name[24];
        long long k;
        double p;
        scanf("%7s %23s %lld %lf", op, name, &k, &p);
        int i = get(name);
        if (op[0] == 'i') { it[i].qty += k; it[i].cost += k * p; }
        else if (it[i].qty < k) printf("not enough %s\n", name);
        else {
            double avg = it[i].cost / it[i].qty;
            profit += k * p - k * avg;
            it[i].cost -= k * avg;
            it[i].qty -= k;
        }
    }
    qsort(it, n, sizeof it[0], cmp);
    for (int i = 0; i < n; i++) printf("%s %lld\n", it[i].name, it[i].qty);
    printf("profit %.2f\n", profit);
    return 0;
}
