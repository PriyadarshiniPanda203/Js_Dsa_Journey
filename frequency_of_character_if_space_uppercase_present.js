const str = "Hello hy World" .toLowerCase()
console.log(str); //hello hy world
let obj ={} 
for(let i=0 ; i< str.length ;i++){
    if(str[i] === " "){
        continue;
    }
    if(obj[str[i]]){
        obj[str[i]]++;
    }else{
        obj[str[i]]=1 ;
    }
} 
for(let key in obj){
      console.log(key + " - " + obj[key])
}

// -------o/p ------------
// hello hy world
// h - 2
// e - 1
// l - 3
// o - 2
// y - 1
// w - 1
// r - 1
// d - 1