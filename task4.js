// Check if Two Strings are Isomorphic
// Two strings are isomorphic if characters in one string can be mapped to characters in another string.

// **Examples:**
// ```javascript
// "egg" and "add" â†’ true
// "hello" and "salom" â†’ false
function func(str1,str2){
    let check = true
    if(str1.length !== str2.length){
        check = false
    }
    let char = ""
    let map =  new Map()
    for(let key of str1){
        for(let item of str2){
            char = item
        }
        if(!map.has(key) && map.get(key) !== char){
            check = false
        }
        map.set(key,char)
    }
    return check
}
console.log(func("egg","odd"))
console.log(func("hello","salom"))