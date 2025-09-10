// Find Common Elements in Two Arrays
// Input: [1, 2, 3] and [2, 3, 4]
// Output: [2, 3]
function func(arr1,arr2){
    let arr=[]
    for(let item of arr1){
        if(arr2.includes(item)){
            arr.push(item)
        }
    }
    return arr
}
console.log(func([1, 2, 3],[2, 3, 4]))