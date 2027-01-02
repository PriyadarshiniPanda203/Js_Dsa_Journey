//palindrom programme

let n=121;
let dummy=n;
let rev=0;
while(n>0){
    let digit=n%10;
    rev=rev*10+digit;
    n=Math.floor(n/10);
}
if(dummy===rev){
 console.log(true);
}
else{
   console.log(false);
}