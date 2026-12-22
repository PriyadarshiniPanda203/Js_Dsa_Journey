//6. Reverse an array , reverse the elements of an array without creating another array.
//    const arr = [10, 20, 30, 40, 50];
//    let newarr=[]
//    for(let i=arr.length-1 ; i>=0 ; i--){
//     // console.log(arr[i]);
//     newarr.push(arr[i])
//    }
//    console.log(newarr);  //[ 50, 40, 30, 20, 10 ]      (Not optimised way )

//    ============================= (optimised way)=========================//

   const arr = [10 , 20 ,30 ,40 ,50 ]
   let start = 0 ;
   let end = arr.length-1 ;
   console.log(arr);   //[ 10, 20, 30, 40, 50 ]
   while(start < end ){
       let temp = arr[start] ;
       arr[start] = arr[end] ;
       arr[end] = temp ;
       start++ ;
       end-- ;
   }
  console.log(arr); //[ 50, 40, 30, 20, 10 ]

// why array is printing updated value not global value ? 
// JavaScript arrays are reference types. Modifying an array through one reference affects the same underlying array, whereas const only prevents reassignment of the variable.