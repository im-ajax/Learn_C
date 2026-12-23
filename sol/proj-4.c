/*@tests
10
open rina
open sumon
deposit 1 100.50
withdraw 1 200
withdraw 1 0.5
transfer 1 2 40.25
balance 2
balance 3
deposit 9 5
transfer 2 1 99
---
4
open a
deposit 1 0.1
deposit 1 0.2
balance 1
@*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

static long long bal[10005];
static int n = 0;

void pr(long long c) { printf("%s%lld.%02lld\n", c < 0 ? "-" : "", llabs(c) / 100, llabs(c) % 100); }

int main(void) {
    int q;
    scanf("%d", &q);
    char cmd[16];
    while (q-- && scanf("%15s", cmd) == 1) {
        if (strcmp(cmd, "open") == 0) { char nm[64]; scanf("%63s", nm); bal[++n] = 0; printf("%d\n", n); continue; }
        int a, b = 0;
        double x = 0;
        scanf("%d", &a);
        if (strcmp(cmd, "transfer") == 0) scanf("%d", &b);
        if (strcmp(cmd, "balance") != 0) scanf("%lf", &x);
        long long amt = llround(x * 100);
        if (a < 1 || a > n || (cmd[0] == 't' && (b < 1 || b > n))) { printf("no account\n"); continue; }
        if (strcmp(cmd, "deposit") == 0) { bal[a] += amt; pr(bal[a]); }
        else if (strcmp(cmd, "balance") == 0) pr(bal[a]);
        else if (bal[a] < amt) printf("insufficient\n");
        else { bal[a] -= amt; if (cmd[0] == 't') bal[b] += amt; pr(bal[a]); }
    }
    return 0;
}
