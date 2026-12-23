#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char *copyOf(const char *s) {
    char *p = malloc(strlen(s) + 1);     // +1: \0-এর জন্য || +1 for the \0
    if (p) strcpy(p, s);
    return p;                            // হিপের ঠিকানা ফেরত দেওয়া নিরাপদ || returning a heap address is safe
}

int main(void) {
    char *name = copyOf("Cody the Robot");
    printf("%s (%zu bytes)\n", name, strlen(name) + 1);
    free(name);

    int rows = 4;
    int **tri = malloc(rows * sizeof *tri);        // প্রতিটি সারির পয়েন্টার || one pointer per row
    for (int i = 0; i < rows; i++) {
        tri[i] = malloc((i + 1) * sizeof *tri[i]); // সারি i-তে i + 1 টি ঘর || row i has i + 1 cells
        for (int j = 0; j <= i; j++) tri[i][j] = i * 10 + j;
    }
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j <= i; j++) printf("%3d", tri[i][j]);
        printf("\n");
    }
    for (int i = 0; i < rows; i++) free(tri[i]);   // আগে সারিগুলো || rows first
    free(tri);                                     // তারপর বাইরেরটা || then the outer one
    return 0;
}
