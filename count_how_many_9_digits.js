//Program for count how many 9 digits present in 1-100
let count = 0;
for(let i = 1; i <= 100; i++) {
    let n = i;
    while(n > 0) {
        let digit = n % 10;
        if(digit === 9) {
            count++;
        }
        n = Math.floor(n / 10);
    }
}
console.log(count);