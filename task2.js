// Sort Array by Frequency
// Input: [4,1,2,1,2,3,3,3]
// Output: [3,3,3,1,1,2,2,4]

function func(numbers){
    let map = new Map()
    let arr =[]
    for(let number of numbers){
        if(!map.has(number)){
            map.set(number,0)
        }
        map.set(number,map.get(number)+1)
    }
    return numbers.sort((a,b) => {
        if(map.get(a) === map.get(b)){
            return a-b
        }
        return map.get(b) - map.get(a)
    })
}
console.log(func([4,1,2,1,2,3,3,3]))