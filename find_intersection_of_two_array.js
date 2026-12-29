const arr1 = [10, 20, 30, 40, 50];
const arr2 = [30, 40, 50, 60, 70];

let set = new Set(arr1);
let common = [];

for (let i = 0; i < arr2.length; i++) {
    if (set.has(arr2[i])) {
        common.push(arr2[i]);
    }
}

console.log(common);