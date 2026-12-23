#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Student { char name[20]; int marks; };

int byValue(const void *a, const void *b) {            // ছোট থেকে বড় || ascending
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);                          // overflow-নিরাপদ || overflow-safe
}

int byMarks(const void *a, const void *b) {            // নম্বর বেশি আগে, সমান হলে নাম || higher marks first, ties by name
    const struct Student *p = a, *q = b;
    if (p->marks != q->marks) return q->marks - p->marks;
    return strcmp(p->name, q->name);
}

int main(void) {
    int a[] = {42, -7, 19, 3, 88, 19};
    qsort(a, 6, sizeof a[0], byValue);
    for (int i = 0; i < 6; i++) printf("%d ", a[i]);
    printf("\n");

    int key = 19;
    int *hit = bsearch(&key, a, 6, sizeof a[0], byValue);   // সাজানো অ্যারেতে খোঁজা || search a sorted array
    printf("19 found at index %td\n", hit ? hit - a : -1);

    struct Student s[] = {{"Rahim", 78}, {"Ayesha", 92}, {"Karim", 78}, {"Nila", 85}};
    qsort(s, 4, sizeof s[0], byMarks);
    for (int i = 0; i < 4; i++) printf("%d. %-7s %d\n", i + 1, s[i].name, s[i].marks);
    return 0;
}
