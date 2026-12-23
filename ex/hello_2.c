#include <stdio.h>

int main(void) {
    printf("Line 1\nLine 2\n");          // \n = নতুন লাইন
    printf("Name:\tRahim\n");            // \t = ট্যাব
    printf("She said \"Hi!\"\n");        // \" = উদ্ধৃতিচিহ্ন
    printf("Path: C:\\Users\\me\n");     // \\ = একটা ব্যাকস্ল্যাশ
    printf("Progress: 75%%\n");          // %% = শতাংশ চিহ্ন
    printf("No newline here...");
    printf(" so this continues the same line.\n");
    return 0;
}
