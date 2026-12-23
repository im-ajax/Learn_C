#include <stdio.h>

size_t myStrlen(const char *s) {
    const char *p = s;
    while (*p) p++;                   // \0 পর্যন্ত এগোও || walk up to \0
    return p - s;                     // শেষ − শুরু || end − start
}

void myStrcpy(char *dst, const char *src) {
    while ((*dst++ = *src++))         // কপি করে এগোয়, \0 কপি হলে থামে || copy and advance, stop after \0
        ;
}

int main(void) {
    char buf[32];
    myStrcpy(buf, "pointers!");
    printf("%s has %zu chars\n", buf, myStrlen(buf));
    return 0;
}
