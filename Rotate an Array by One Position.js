const arr = [1, 2, 3, 4, 5];
let last = arr[arr.length - 1];

for (let i = arr.length - 1; i > 0; i--) {
    arr[i] = arr[i - 1];
}

arr[0] = last;

console.log(arr);
// [5, 1, 2, 3, 4] ----->o/p 
// How it works
// 1. Store the last element (5) in last.
// 2. Shift every element one position to the right.
// 3. Put last at index 0.
// Complexity:
// - Time: O(n)
// - Space: O(1)