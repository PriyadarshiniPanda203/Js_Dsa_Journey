// Move all zeros to the end
const arr = [0, 1, 0, 3, 12, 0, 5];

let index = 0;

// Step 1: Place all non-zero elements at the beginning
for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
        arr[index] = arr[i];
        index++;
    }
}

// Step 2: Fill the remaining positions with zeros
for (let i = index; i < arr.length; i++) {
    arr[i] = 0;
}

console.log(arr);