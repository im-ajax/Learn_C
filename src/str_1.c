#include <stdio.h>

int main(void) {
    char s[] = "Hello";                      // ৬টি ঘর: H e l l o \0 || 6 cells: H e l l o \0
    printf("%s has %zu bytes\n", s, sizeof s);
    for (int i = 0; i <= 5; i++) {
        printf("s[%d] = '%c' (%d)\n", i, s[i] ? s[i] : '0', s[i]);
    }
    s[0] = 'J';                              // অ্যারে, তাই বদলানো যায় || an array, so it can change
    printf("%s\n", s);
    s[2] = '\0';                             // মাঝখানে শেষ চিহ্ন! || an end marker in the middle!
    printf("%s\n", s);                       // "Je" পর্যন্ত || only up to "Je"
    return 0;
}
