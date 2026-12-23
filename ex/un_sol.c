#include <stdio.h>
#include <string.h>

typedef enum { CASH, CARD, MOBILE } PayType;

typedef struct {
    PayType type;
    union { double amount; int last4; char phone[15]; } u;
} Payment;

void show(const Payment *p) {
    switch (p->type) {
        case CASH:   printf("Cash: %.2f\n", p->u.amount); break;
        case CARD:   printf("Card ending in %04d\n", p->u.last4); break;
        case MOBILE: printf("Mobile: %s\n", p->u.phone); break;
    }
}

int main(void) {
    Payment ps[3];
    ps[0].type = CASH;   ps[0].u.amount = 250.5;
    ps[1].type = CARD;   ps[1].u.last4 = 42;
    ps[2].type = MOBILE; strcpy(ps[2].u.phone, "01700000000");
    for (int i = 0; i < 3; i++) show(&ps[i]);
    return 0;
}
