// Add Even Index Elements
// Input: [1,2,3,4]
// Output: [1,2,3,4,1,3]
// // 1 (index 0) and 3 (index 2) are added because their indices are even
function func(arr){
    let newarr = []
    for(let i=0; i<arr.length; i++){
        if(i%2==0){
            newarr.push(arr[i])
        }
    }
    return arr.concat(newarr)
}
console.log(func([1,2,3,4]))