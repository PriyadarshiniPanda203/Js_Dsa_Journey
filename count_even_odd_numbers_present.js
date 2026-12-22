//count even and odd numbers present in the array
const arr = [2 , 8 ,18 , 3 , 98]
let even = 0;
let odd = 0 ;

for (let i= 0; i< arr.length; i++) {
  if(arr[i] % 2 ===0 ){
    even ++ ;
  }else
    odd ++ ;
}
console.log(even);  //4
console.log(odd);   //1

