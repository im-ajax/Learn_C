/*@tests
a(b[c]{d}e)f
([)]
((()
x)y
no brackets at all
{[()()]}
---
)
---
}{
@*/
#include <stdio.h>
#include <string.h>

int main(void) {
    static char line[10010], st[10010];
    while (fgets(line, sizeof line, stdin)) {
        line[strcspn(line, "\r\n")] = '\0';
        int top = 0, bad = 0, n = strlen(line);
        for (int i = 0; i < n && !bad; i++) {
            char c = line[i];
            if (c == '(' || c == '[' || c == '{') st[top++] = c;
            else if (c == ')' || c == ']' || c == '}') {
                char want = c == ')' ? '(' : c == ']' ? '[' : '{';
                if (!top || st[top - 1] != want) bad = i + 1; else top--;
            }
        }
        if (!bad && top) bad = n + 1;
        if (bad) printf("error at %d\n", bad); else printf("balanced\n");
    }
    return 0;
}
