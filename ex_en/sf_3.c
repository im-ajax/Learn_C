#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "banana bandana";
    char *p = strchr(s, 'n');
    printf("first 'n' at index %ld\n", p - s);          // pointer − start = index

    char *q = strstr(s, "band");
    if (q != NULL) printf("\"band\" starts at %ld: %s\n", q - s, q);

    int count = 0;
    for (char *r = s; (r = strstr(r, "an")) != NULL; r++) count++;   // after a hit, search again one char later
    printf("\"an\" occurs %d times\n", count);
    return 0;
}
