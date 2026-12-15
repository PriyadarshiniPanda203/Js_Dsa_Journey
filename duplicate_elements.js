
//print duplicate Elements 
function duplicateElements(arr) {
    let obj = {};
    for (let i=0; i< arr.length; i++) {
        if (obj[arr[i]]) {
            //if it exists
            obj[arr[i]]++;
        } else {
            obj[arr[i]] = 1;
        }
    }

    for (let key in obj) {
        if (obj[key] > 1) {
            console.log(key);
        }
    }
}
duplicateElements([10, 20, 30, 40, 30, 10])