// Program for count how many zeros are present in the given number
function zeroPresent(n){
let count=0;
while(n>0){
    let digit=n%10;
    if(digit==0){
        count++
    }
    n=Math.floor(n/10)
}
console.log(count);

}
zeroPresent(1002003450);