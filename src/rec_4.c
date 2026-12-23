#include <stdio.h>

int moves = 0;

void hanoi(int n, char from, char to, char via) {
    if (n == 0) return;                    // কিছু সরানোর নেই || nothing to move
    hanoi(n - 1, from, via, to);           // ওপরের n-1টা সাহায্যকারী খুঁটিতে || top n-1 to the helper peg
    printf("Move disk %d from %c to %c\n", n, from, to);
    moves++;
    hanoi(n - 1, via, to, from);           // আবার n-1টা লক্ষ্যে || then n-1 onto the target
}

int main(void) {
    hanoi(3, 'A', 'C', 'B');
    printf("Total moves: %d\n", moves);
    return 0;
}
