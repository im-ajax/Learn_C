#include <stdio.h>

int main(void) {
    int before = 111;
    int a[3] = {1, 2, 3};
    int after = 222;
    for (int i = 0; i <= 3; i++) {   // ভুল: i = 3 সীমার বাইরে
        a[i] = 0;
    }
    printf("before = %d, after = %d\n", before, after);   // কোনো একটা নষ্ট হতে পারে
    return 0;
}
