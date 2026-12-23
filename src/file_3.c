#include <stdio.h>
#include <string.h>

int main(void) {
    FILE *f = fopen("scores.csv", "w");        // আগে একটা নমুনা CSV বানাই || first make a sample CSV
    if (!f) return 1;
    fputs("name,marks\nRahim,78\nAyesha,92\nbroken line\nKarim,85\n", f);
    fclose(f);

    f = fopen("scores.csv", "r");
    if (!f) { perror("scores.csv"); return 1; }
    char line[100], name[50];
    int marks, count = 0, bad = 0, best = -1;
    char bestName[50] = "";
    double sum = 0;
    fgets(line, sizeof line, f);               // শিরোনামের লাইন বাদ || skip the header line
    while (fgets(line, sizeof line, f)) {
        if (sscanf(line, "%49[^,],%d", name, &marks) != 2) { bad++; continue; }   // কমা পর্যন্ত নাম || name up to the comma
        count++;
        sum += marks;
        if (marks > best) { best = marks; strcpy(bestName, name); }
    }
    fclose(f);
    printf("%d records, %d bad lines\n", count, bad);
    printf("top: %s (%d), average %.2f\n", bestName, best, sum / count);
    return 0;
}
