/*@tests
15 8
---
22 12
---
19 1
---
20 1
---
1 3
---
21 3
---
23 7
---
22 11
---
21 11
---
31 12
@*/
#include <stdio.h>

int main(void) {
    int d, m;
    scanf("%d %d", &d, &m);
    const char *s = "";
    switch (m) {
        case 1:  s = d <= 19 ? "Capricorn" : "Aquarius"; break;
        case 2:  s = d <= 18 ? "Aquarius" : "Pisces"; break;
        case 3:  s = d <= 20 ? "Pisces" : "Aries"; break;
        case 4:  s = d <= 19 ? "Aries" : "Taurus"; break;
        case 5:  s = d <= 20 ? "Taurus" : "Gemini"; break;
        case 6:  s = d <= 20 ? "Gemini" : "Cancer"; break;
        case 7:  s = d <= 22 ? "Cancer" : "Leo"; break;
        case 8:  s = d <= 22 ? "Leo" : "Virgo"; break;
        case 9:  s = d <= 22 ? "Virgo" : "Libra"; break;
        case 10: s = d <= 22 ? "Libra" : "Scorpio"; break;
        case 11: s = d <= 21 ? "Scorpio" : "Sagittarius"; break;
        case 12: s = d <= 21 ? "Sagittarius" : "Capricorn"; break;
    }
    printf("%s\n", s);
    return 0;
}
