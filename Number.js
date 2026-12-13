// 1 ) wap to check whether the number is even or odd 

// function isEven(n){
//   if(n%2 === 0 ){
//     console.log(`${n} is even `);

//   }
//   else{
//     console.log(`${n} is odd `);

//   }
// }
// // isEven(10)      // is even 
// isEven(5)          // is odd 

// or  

// function  isEven(n){
//      if (n!=0){
//          if(n % 2 === 0 ){
//             console.log(`${n} is even `);

//          } else{
//             console.log(`${n} is odd`);
//          }
//      }
// }



// 2) wap to find Square of a number 

// function Square(n){
//  let Square = n * n  
//   console.log(Square);      // 100   
// }
// // Square(10) 
// Square(22)                // 484



// or  
//  function Square(n) {
//     return n **2 
//  }
//    console.log(Square(10))       // 100 
//     console.log(Square(44))      //  1936 



// 3) wap to find first n even numbers 

// function firstEvenNumbers(n){

//  let evens = []
//  let i = 0 

//  while(evens.length < n){
//     if(i % 2 === 0){
//         evens.push(i)
//     }
//    i++ 
//  } 
//  console.log(evens);


// }
// // firstEvenNumbers(10)    //[ 0,  2,  4,  6,  8, 10, 12, 14, 16, 18 ]
// firstEvenNumbers(20)      //[0,  2,  4,  6,  8, 10, 12,14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38]

// 4) wap to find first n even numbers sum 

// function firsteven(n){

//     let even = []
//     let i = 0 
//     let sum = 0;
//     while(even.length < n){
//         if(i % 2 === 0){
//              even.push(i)
//             sum= sum + i
//         }
//         i++ 
//     }
//  console.log(`first ${n} even numbers are : ${even}`);   
//  console.log(`sum of these numbers are : ${sum} `);
// }
// firsteven(5)                 //first 5 even numbers are : 0,2,4,6,8    sum of these numbers are : 20 


// or  wap to find first n even numbers sum (without using array)


// function sumOfNEven(n){
//     let sum = 0;
//     let count = 0;
//     let i = 1;
//     while(count<n){
//         if(i%2===0){
//             sum+=i;
//             count++;
//         }
//         i++;
//     }
//     console.log(`The sum of the first ${n} even numbers is :${sum}`);
// }
// sumOfNEven(15);  



// or using reduce method 


// syntax-----> 
// array.reduce((accumulator, currentValue, currentIndex, array) => {
//   Logic to update and return the accumulator
// }, initialValue);

// function firsteven(n) {

//     let evens = []
//     let i = 0

//     while (evens.length < n) {
//         if (i % 2 === 0) {
//             evens.push(i)
//         }
//         i++
//     }
//     let sumofevens = evens.reduce((acc, value) => {
//         return acc + value
//     }, 0)
    
//     console.log(`array of evens:${evens}`);
    
//     console.log(` sum of first ${n} numbers : ${sumofevens}`);
// }
// firsteven(20)
//array of evens:0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38
//  sum of first 20 numbers : 380

