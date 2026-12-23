// Move all zeros to the end
const arr = [0, 1, 0, 3, 12, 0, 5]; 
let start= 0
let end=arr.length-1;
// console.log(start);
// console.log(end);
while(start < end ){
    if(arr[start] ===0 && arr[end]!==0){
        let temp = arr[start];
          arr[start] =  arr[end] ;
           arr[end] = temp;;
           start++ 
           end--
    }else if(arr[start] !== 0 && arr[end]===0){
         start++ 
           end--
    }
    
}console.log(arr)




