/*@tests
4721
---
1000
---
9999
---
5050
@*/
/*@gen
for _ in range(4): tests.append(str(random.randint(1000, 9999)))
@*/
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int sum = n % 10;               // একক || ones
    n /= 10;
    sum += n % 10;                  // দশক || tens
    n /= 10;
    sum += n % 10;                  // শতক || hundreds
    n /= 10;
    sum += n;                       // হাজার || thousands
    printf("%d\n", sum);
    return 0;
}
