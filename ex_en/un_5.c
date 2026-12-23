#include <stdio.h>

enum { READ = 4, WRITE = 2, EXEC = 1 };      // one bit each

struct Flags {                                // bit-fields
    unsigned read : 1;
    unsigned write : 1;
    unsigned exec : 1;
};

int main(void) {
    int perm = 0;
    perm |= READ;                             // turn on
    perm |= EXEC;
    printf("perm = %d, can write? %s\n", perm, (perm & WRITE) ? "yes" : "no");
    perm &= ~EXEC;                            // turn off
    perm ^= WRITE;                            // toggle
    printf("perm = %d: %c%c%c\n", perm, perm & READ ? 'r' : '-', perm & WRITE ? 'w' : '-', perm & EXEC ? 'x' : '-');

    struct Flags f = {1, 0, 1};
    printf("bit-fields: r=%u w=%u x=%u, sizeof = %zu\n", f.read, f.write, f.exec, sizeof f);
    return 0;
}
