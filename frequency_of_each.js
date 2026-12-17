const str = "programming";
// console.log(str[0]);  // p 
let obj ={} ;
for(let i=0 ; i<str.length ;i++){
    if(obj[str[i]]){
        obj[str[i]] ++ ;
    }
    else{
        obj[str[i]] =1 ;
    }
}

for(let key in obj){
    console.log(key + " - "+ obj[key]);
}

// p-1
// r-2
// o-1
// g-2
// a-1
// m-2
// i-1
// n-1