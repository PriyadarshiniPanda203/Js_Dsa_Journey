function Remove_duplicate_element(arr) {
    let obj = {}
    let result = []
    for (let i = 0; i < arr.length; i++) {
        if (!obj[arr[i]]) {  //if element not present 
            obj[arr[i]] = 1;
            result.push(arr[i])

        }
    }

    console.log(result);
    
}
    Remove_duplicate_element([10, 20, 30, 10, 20])