// Rotate Array K Times
// Rotate an array to the right by k positions.

// **Example:**
// ```javascript
// Input: [1,2,3,4,5,6,7], k = 3
// Output: [5,6,7,1,2,3,4]

function func(arr,k){
    k = k% arr.length
    return arr.slice(-k).concat(arr.slice(0,-k))
}
console.log(func([1,2,3,4,5,6,7],3))