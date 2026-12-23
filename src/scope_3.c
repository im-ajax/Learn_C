#include <stdio.h>

int nextId(void) {
    static int id = 0;           // একবারই 0 হয়, তারপর মনে রাখে || set to 0 once, then remembered
    id++;
    return id;
}

void visit(void) {
    static int count = 0;
    int normal = 0;              // প্রতিবার নতুন || fresh every call
    count++;
    normal++;
    printf("visit: static count = %d, normal = %d\n", count, normal);
}

int main(void) {
    visit();
    visit();
    visit();
    printf("IDs: %d %d %d\n", nextId(), nextId(), nextId());
    return 0;
}
