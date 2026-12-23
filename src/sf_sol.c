//@in Ayesha Rahman
#include <stdio.h>
#include <string.h>

int main(void) {
    char a[50], b[50], full[110];
    scanf("%49s %49s", a, b);
    snprintf(full, sizeof full, "%s, %s", b, a);
    printf("%s (%zu)\n", full, strlen(full));
    int cnt = 0;
    for (char *p = full; (p = strchr(p, 'a')) != NULL; p++) cnt++;
    printf("'a' appears %d times\n", cnt);
    return 0;
}
