// Input: ["bat", "tab", "tap", "pat", "cat"]
// Output: [["bat", "tab"], ["tap", "pat"], ["cat"]]

function func(words){
    let map = new Map()
    for(let word of words){
        let key = word.split("").sort().join("")
        if(!map.has(key)){
            map.set(key,[])
        }
        map.get(key).push(word)
    }
    return Array.from(map.values())
}
console.log(func(["bat", "tab", "tap", "pat", "cat"]))