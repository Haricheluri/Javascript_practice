//arrow functions
const sum=(a,b)=>a+b;
console.log(sum(2,4));
//anonymous functions
//a function with no name is called anonyms
var a=function(){
    console.log("HELLO WORLD");
}
a();
// first class functions--->refer book 
// IIFE--->Self invoking functions
(function hello(){
    var a=18;
    console.log("HI");
})();