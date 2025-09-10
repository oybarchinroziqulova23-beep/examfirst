// Capitalize First and Last Two Characters
// "javascript" → "JAvascriPT"
// "java" → Error: Word must have at least 8 characters
function func(str){
    let n = str.length
    if(n<8){
        return "Siz kiritgan so'z 8 harfdan kam, qaytadan kiriting"
    }
    else{
        return str.slice(0,2).toUpperCase().concat(str.slice(2,n-2)).concat(str.slice(-(2)).toUpperCase())
    }
}
console.log(func("javascript"))
console.log(func("java"))
