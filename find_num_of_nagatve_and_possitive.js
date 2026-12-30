const arr = [10, -5, 20, -8, 0, 0, 15, -3]; 
let positive = 0 ;
let negative = 0 ; 
let zero = 0  ;
for (let i = 0; i < arr.length; i++) {
   if(arr[i]>0){
      positive++ ;
   }else if(arr[i] < 0){
    negative ++ 
   } else{
       zero++
   }

}
console.log(`the positive numbers are = ${positive} 
    the nagative numbers are = ${negative}  
     the number of zeros are = ${zero} `);
