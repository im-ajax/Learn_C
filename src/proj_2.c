#include <stdio.h>
#include <stdlib.h>

// খেলোয়াড় না থাকায় একটা "বট" বাইনারি সার্চে খেলে || with no human here, a bot plays using binary search
int guessGame(int secret, int lo, int hi) {
    int tries = 0;
    while (lo <= hi) {
        int guess = lo + (hi - lo) / 2;
        tries++;
        printf("  try %d: %d -> ", tries, guess);
        if (guess == secret) { printf("correct!\n"); return tries; }
        if (guess < secret) { printf("too small\n"); lo = guess + 1; }
        else { printf("too big\n"); hi = guess - 1; }
    }
    return -1;
}

int main(void) {
    srand(7);
    for (int round = 1; round <= 2; round++) {
        int secret = 1 + rand() % 100;
        printf("round %d (secret hidden):\n", round);
        int t = guessGame(secret, 1, 100);
        printf("found in %d tries (never more than 7 for 1..100: 2^7 = 128)\n", t);
    }
    return 0;
}
