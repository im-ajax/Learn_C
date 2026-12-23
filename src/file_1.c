#include <stdio.h>

int main(void) {
    FILE *f = fopen("notes.txt", "w");          // লেখার জন্য খোলা (না থাকলে তৈরি) || open for writing (created if missing)
    if (f == NULL) {                            // সবসময় যাচাই || always check
        printf("could not open the file\n");
        return 1;
    }
    fprintf(f, "Cody learns C\n");              // printf-এর মতো, কিন্তু ফাইলে || like printf, but into the file
    for (int i = 1; i <= 3; i++) fprintf(f, "line %d: %d squared is %d\n", i, i, i * i);
    fclose(f);                                  // বন্ধ: সব লেখা ডিস্কে যায় || close: everything reaches the disk

    f = fopen("notes.txt", "r");                // এবার পড়ার জন্য || now for reading
    if (f == NULL) return 1;
    char line[100];
    int n = 0;
    while (fgets(line, sizeof line, f) != NULL) {   // প্রতিটি লাইন || line by line
        n++;
        printf("[%d] %s", n, line);
    }
    fclose(f);
    printf("%d lines read\n", n);
    return 0;
}
