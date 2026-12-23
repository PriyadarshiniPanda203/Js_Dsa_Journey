// minimum element in a given array 
const arr = [25, 10, 45, 5, -30, 15];
let min = arr[0] 
for(let i=1 ; i<arr.length ; i++){
     if(arr[i] < min){
        min = arr[i]
     }
}
console.log(min);
