#include <stdio.h>

size_t myStrlen(const char *s) {
    const char *p = s;
    while (*p) p++;                   // walk up to \0
    return p - s;                     // end − start
}

void myStrcpy(char *dst, const char *src) {
    while ((*dst++ = *src++))         // copy and advance, stop after \0
        ;
}

int main(void) {
    char buf[32];
    myStrcpy(buf, "pointers!");
    printf("%s has %zu chars\n", buf, myStrlen(buf));
    return 0;
}
