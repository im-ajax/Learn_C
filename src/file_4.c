#include <stdio.h>

struct Rec { int id; double score; };

int main(void) {
    struct Rec data[4] = {{101, 78.5}, {102, 91.0}, {103, 66.25}, {104, 88.0}};
    FILE *f = fopen("records.bin", "wb");                 // বাইনারি লেখা || binary write
    if (!f) return 1;
    fwrite(data, sizeof data[0], 4, f);                   // মেমরির বাইট হুবহু || memory bytes exactly
    fclose(f);

    f = fopen("records.bin", "rb");
    if (!f) return 1;
    fseek(f, 0, SEEK_END);
    printf("file size: %ld bytes (%zu per record)\n", ftell(f), sizeof(struct Rec));
    struct Rec r;
    fseek(f, 2 * sizeof r, SEEK_SET);                     // সরাসরি ৩য় রেকর্ডে || jump straight to the 3rd record
    if (fread(&r, sizeof r, 1, f) == 1)
        printf("record 2: id %d, score %.2f\n", r.id, r.score);
    fclose(f);
    return 0;
}
