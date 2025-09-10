// Find Majority Element
// Input: [3, 3, 4, 2, 3, 3, 3]
// Output: 3
 function func(arr){
    let n = arr.length
    let map = new Map()
    for(let number of arr){
        if(!map.has(number)){
            map.set(number,1)
        }
       map.set(number,map.get(number)+1)
    }
    let newarr = Object.values(map)
    return newarr
    
 }
 console.log(func([3, 3, 4, 2, 3, 3, 3]))