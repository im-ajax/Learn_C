#include <stdio.h>
#include <string.h>

int main(void) {
    printf("%d %d %d\n", strcmp("cat", "car") > 0, strcmp("cat", "cat"), strcmp("Cat", "cat") < 0);

    char w[5][20] = {"mango", "apple", "Banana", "cherry", "apple"};
    for (int i = 0; i < 5; i++)                       // বাবল সর্ট, strcmp দিয়ে || bubble sort with strcmp
        for (int j = 0; j < 4 - i; j++)
            if (strcmp(w[j], w[j + 1]) > 0) {
                char t[20];
                strcpy(t, w[j]);                      // অদলবদলও strcpy দিয়ে || swapping uses strcpy too
                strcpy(w[j], w[j + 1]);
                strcpy(w[j + 1], t);
            }
    for (int i = 0; i < 5; i++) printf("%s\n", w[i]);  // বড় হাতের B আগে || capital B comes first
    return 0;
}
