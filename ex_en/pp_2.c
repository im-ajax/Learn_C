#include <stdio.h>

#define SHOW(e) printf("%s = %d\n", #e, (e))   // #e: the expression as a string
#define MAKE_VAR(name, n) int name##n = n      // ## glues tokens

int main(void) {
    int a = 7, b = 3;
    SHOW(a + b);
    SHOW(a * b - 1);
    SHOW(a % b);
    MAKE_VAR(item, 5);                         // int item5 = 5;
    printf("item5 = %d\n", item5);
    printf("this is line %d in function %s\n", __LINE__, __func__);
    printf("C standard version: %ld\n", __STDC_VERSION__);
    return 0;
}
