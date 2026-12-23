/*@tests
3
101 78.5
102 91
103 66.25
4
2 0 1 2
---
1
7 100
1
0
@*/
#include <stdio.h>

struct Rec { int id; double score; };

int main(void) {
    int n, q;
    scanf("%d", &n);
    FILE *f = fopen("rec.bin", "wb");
    if (!f) return 1;
    for (int i = 0; i < n; i++) {
        struct Rec r;
        scanf("%d %lf", &r.id, &r.score);
        fwrite(&r, sizeof r, 1, f);
    }
    fclose(f);
    f = fopen("rec.bin", "rb");
    if (!f) return 1;
    scanf("%d", &q);
    while (q--) {
        int k;
        struct Rec r;
        scanf("%d", &k);
        fseek(f, (long)k * sizeof r, SEEK_SET);
        if (fread(&r, sizeof r, 1, f) == 1) printf("%d %.2f\n", r.id, r.score);
    }
    fclose(f);
    return 0;
}
