//  Email Validator
//  "hello@loremipsum" → false
// "hello@lorem.ipsum" → true
// "he.llo@loremipsum." → false
// "@hello.loremipsum" → false
// "@helloloremipsum" → false
// "hello.lor@emipsum" → false
// "hello@world.com" → true
function func(str){
    // if(str.(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)g)
}