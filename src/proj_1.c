//@in add 1 Rahim 78 65 90
//@in add 2 Ayesha 92 88 95
//@in add 3 Karim 55 38 70
//@in add 2 Nila 80 80 80
//@in list
//@in update 3 2 61
//@in find ka
//@in rank
//@in save
//@in remove 1
//@in load
//@in list
//@in quit
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

#define FILE_NAME "students.csv"
#define SUBJECTS 3

struct Student { int id; char name[32]; int marks[SUBJECTS]; };
struct Book { struct Student *a; int n, cap; };          // ডাইনামিক অ্যারে || a dynamic array

int total(const struct Student *s) {
    int t = 0;
    for (int i = 0; i < SUBJECTS; i++) t += s->marks[i];
    return t;
}

int grow(struct Book *b) {                                // ধারণক্ষমতা দ্বিগুণ || double the capacity
    int nc = b->cap ? b->cap * 2 : 4;
    struct Student *t = realloc(b->a, nc * sizeof *t);
    if (!t) return 0;                                     // পুরনো অ্যারে অক্ষত || the old array is untouched
    b->a = t;
    b->cap = nc;
    return 1;
}

int findById(const struct Book *b, int id) {              // সূচক, না থাকলে -1 || index, or -1
    for (int i = 0; i < b->n; i++)
        if (b->a[i].id == id) return i;
    return -1;
}

void add(struct Book *b, struct Student s) {
    if (findById(b, s.id) >= 0) { printf("id %d already exists\n", s.id); return; }
    if (b->n == b->cap && !grow(b)) { printf("out of memory\n"); return; }
    b->a[b->n++] = s;
    printf("added %s\n", s.name);
}

void printOne(const struct Student *s) {
    printf("%3d  %-8s", s->id, s->name);
    for (int i = 0; i < SUBJECTS; i++) printf(" %3d", s->marks[i]);
    printf("  = %3d\n", total(s));
}

void list(const struct Book *b) {
    printf(" id  name      m1  m2  m3  total\n");
    for (int i = 0; i < b->n; i++) printOne(&b->a[i]);
    printf("(%d students)\n", b->n);
}

int containsIgnoreCase(const char *hay, const char *needle) {
    for (; *hay; hay++) {
        int k = 0;
        while (needle[k] && tolower((unsigned char)hay[k]) == tolower((unsigned char)needle[k])) k++;
        if (!needle[k]) return 1;
    }
    return 0;
}

void find(const struct Book *b, const char *part) {
    int hits = 0;
    for (int i = 0; i < b->n; i++)
        if (containsIgnoreCase(b->a[i].name, part)) { printOne(&b->a[i]); hits++; }
    if (!hits) printf("nobody matches \"%s\"\n", part);
}

void update(struct Book *b, int id, int subject, int mark) {
    int i = findById(b, id);
    if (i < 0 || subject < 1 || subject > SUBJECTS || mark < 0 || mark > 100) { printf("invalid update\n"); return; }
    b->a[i].marks[subject - 1] = mark;
    printf("updated %s\n", b->a[i].name);
}

void removeId(struct Book *b, int id) {
    int i = findById(b, id);
    if (i < 0) { printf("no student %d\n", id); return; }
    printf("removed %s\n", b->a[i].name);
    memmove(&b->a[i], &b->a[i + 1], (b->n - i - 1) * sizeof b->a[0]);   // ক্রম রেখে সরানো || shift, keeping the order
    b->n--;
}

int byTotal(const void *x, const void *y) {
    const struct Student *p = x, *q = y;
    int d = total(q) - total(p);
    return d ? d : strcmp(p->name, q->name);
}

void rank(const struct Book *b) {
    struct Student *copy = malloc(b->n * sizeof *copy);   // আসল ক্রম নষ্ট না করতে কপি || a copy keeps the original order
    if (!copy) return;
    memcpy(copy, b->a, b->n * sizeof *copy);
    qsort(copy, b->n, sizeof *copy, byTotal);
    for (int i = 0; i < b->n; i++) {
        int fail = 0;
        for (int k = 0; k < SUBJECTS; k++) if (copy[i].marks[k] < 40) fail = 1;
        printf("#%d %-8s %3d %s\n", i + 1, copy[i].name, total(&copy[i]), fail ? "(fail)" : "");
    }
    free(copy);
}

void save(const struct Book *b) {
    FILE *f = fopen(FILE_NAME ".tmp", "w");               // আগে অস্থায়ী ফাইল || a temporary file first
    if (!f) { perror("save"); return; }
    fprintf(f, "id,name,m1,m2,m3\n");
    for (int i = 0; i < b->n; i++) {
        const struct Student *s = &b->a[i];
        fprintf(f, "%d,%s,%d,%d,%d\n", s->id, s->name, s->marks[0], s->marks[1], s->marks[2]);
    }
    fclose(f);
    rename(FILE_NAME ".tmp", FILE_NAME);                  // সফল হলে তবেই বদল || replace only once it succeeded
    printf("saved %d students\n", b->n);
}

void load(struct Book *b) {
    FILE *f = fopen(FILE_NAME, "r");
    if (!f) { printf("no saved file yet\n"); return; }
    b->n = 0;
    char line[128];
    fgets(line, sizeof line, f);                          // শিরোনাম বাদ || skip the header
    while (fgets(line, sizeof line, f)) {
        struct Student s;
        if (sscanf(line, "%d,%31[^,],%d,%d,%d", &s.id, s.name, &s.marks[0], &s.marks[1], &s.marks[2]) != 5) continue;
        if (b->n == b->cap && !grow(b)) break;
        b->a[b->n++] = s;
    }
    fclose(f);
    printf("loaded %d students\n", b->n);
}

int main(void) {
    struct Book book = {NULL, 0, 0};
    char cmd[16];
    while (printf("> "), scanf("%15s", cmd) == 1) {
        printf("%s\n", cmd);                              // ইনপুট দেখাই (রিডাইরেক্টে) || echo the command (input is redirected)
        if (strcmp(cmd, "add") == 0) {
            struct Student s;
            if (scanf("%d %31s %d %d %d", &s.id, s.name, &s.marks[0], &s.marks[1], &s.marks[2]) == 5) add(&book, s);
            else { printf("usage: add ID NAME M1 M2 M3\n"); break; }
        } else if (strcmp(cmd, "list") == 0) list(&book);
        else if (strcmp(cmd, "find") == 0) { char p[32]; if (scanf("%31s", p) == 1) find(&book, p); }
        else if (strcmp(cmd, "update") == 0) { int id, sub, m; if (scanf("%d %d %d", &id, &sub, &m) == 3) update(&book, id, sub, m); }
        else if (strcmp(cmd, "remove") == 0) { int id; if (scanf("%d", &id) == 1) removeId(&book, id); }
        else if (strcmp(cmd, "rank") == 0) rank(&book);
        else if (strcmp(cmd, "save") == 0) save(&book);
        else if (strcmp(cmd, "load") == 0) load(&book);
        else if (strcmp(cmd, "quit") == 0) break;
        else printf("commands: add list find update remove rank save load quit\n");
    }
    free(book.a);
    printf("bye\n");
    return 0;
}
