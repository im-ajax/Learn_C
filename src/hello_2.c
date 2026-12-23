#include <stdio.h>

int main(void) {
    printf("Line 1\nLine 2\n");          // \n = নতুন লাইন || \n = new line
    printf("Name:\tRahim\n");            // \t = ট্যাব || \t = tab
    printf("She said \"Hi!\"\n");        // \" = উদ্ধৃতিচিহ্ন || \" = a quote mark
    printf("Path: C:\\Users\\me\n");     // \\ = একটা ব্যাকস্ল্যাশ || \\ = one backslash
    printf("Progress: 75%%\n");          // %% = শতাংশ চিহ্ন || %% = a percent sign
    printf("No newline here...");
    printf(" so this continues the same line.\n");
    return 0;
}
