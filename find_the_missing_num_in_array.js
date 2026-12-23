// Given an array containing numbers from 1 to 6, one number is missing..//
const arr = [1, 2, 3, 5, 6];
let num = arr[arr.length-1];
let expected_sum = num * (num + 1)/2 ;
let actual_sum = 0 ;
for (let i=0; i<arr.length; i++) {
     actual_sum += arr[i];
}
// console.log(sum);
// console.log(sum_of_nums);
let missing =expected_sum -  actual_sum ;
console.log(missing); //4


