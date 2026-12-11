const arr = [10, 5, 20, 8, 15];
let largest = arr[0];
let second_largest = -Infinity;
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
        second_largest = largest ;
        largest = arr[i];
    }
    else if(arr[i]>second_largest && arr[i]!==largest){
        second_largest = arr[i];
    }
}
console.log(second_largest);