// Count Character Occurrences in Array
// Input: ["hello", "string hello", "world is beautiful"], "e"
// Output: 4
// // "e" appears 4 times total across all strings
function func(words,char){
    let count = 0
    for(let word of words){
        for(let item of word){
            if(item === char){
                count++
            }
        }
    }
    return count
}
console.log(func(["hello", "string hello", "world is beautiful"],"e"))