#include <stdio.h>
#include <string.h>

int main(void) {
    char first[20] = "Cody";
    char full[50];
    strcpy(full, first);                 // কপি
    strcat(full, " the Robot");          // জোড়া
    printf("%s (%zu chars)\n", full, strlen(full));

    char msg[40];
    snprintf(msg, sizeof msg, "%s is %d years old", first, 3);   // স্ট্রিংয়ে printf
    printf("%s\n", msg);

    char small[8];
    snprintf(small, sizeof small, "%s", "Bangladesh");   // নিরাপদ: ৭ অক্ষর + \0
    printf("%s\n", small);
    return 0;
}
