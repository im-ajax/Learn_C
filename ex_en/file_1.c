#include <stdio.h>

int main(void) {
    FILE *f = fopen("notes.txt", "w");          // open for writing (created if missing)
    if (f == NULL) {                            // always check
        printf("could not open the file\n");
        return 1;
    }
    fprintf(f, "Cody learns C\n");              // like printf, but into the file
    for (int i = 1; i <= 3; i++) fprintf(f, "line %d: %d squared is %d\n", i, i, i * i);
    fclose(f);                                  // close: everything reaches the disk

    f = fopen("notes.txt", "r");                // now for reading
    if (f == NULL) return 1;
    char line[100];
    int n = 0;
    while (fgets(line, sizeof line, f) != NULL) {   // line by line
        n++;
        printf("[%d] %s", n, line);
    }
    fclose(f);
    printf("%d lines read\n", n);
    return 0;
}
