#include <stdio.h>

void doubleAll(int a[], int n) {     // a আসলে ঠিকানা || a is really an address
    for (int i = 0; i < n; i++) a[i] *= 2;
}

int sum(const int a[], int n) {      // const: বদলাবে না || const: will not change it
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    return s;
}

int main(void) {
    int v[4] = {1, 2, 3, 4};
    doubleAll(v, 4);                 // আসল অ্যারে বদলায় || the real array changes
    for (int i = 0; i < 4; i++) printf("%d ", v[i]);
    printf("\nsum = %d\n", sum(v, 4));
    return 0;
}
