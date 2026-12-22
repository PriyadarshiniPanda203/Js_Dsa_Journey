// calculate sum and average of the given array
const arr = [2,3 ,6,8,3.7];
let sum = 0;
let avg = 0;
let count=0 ;
for(let i=0 ; i<arr.length ; i++){
    sum += arr[i] ;
    count ++ ;
}
avg = sum / count ;
console.log(sum);  //22.7
// console.log(count);
console.log(avg);  //4.54




