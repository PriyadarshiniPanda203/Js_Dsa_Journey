function frequency_of_characters(arr){
let obj={10:1};
for(let i=0 ; i<arr.length ; i++){
    if(obj[arr[i]]){    //{1,}
        obj[arr[i]] ++;
    }else{
        obj[arr[i]] = 1;
    }
}
for(let key in obj){
    console.log(key + "-" + obj[key]);
}
}
frequency_of_characters([1, 2, 3, 2, 4, 1, 5])

// -----output----
// 1-2
// 2-2
// 3-1
// 4-1
// 5-1
// 10-1


// let obj = {10:2};
// obj[10] =3;
// console.log(obj);  //{ '10': 3 }
