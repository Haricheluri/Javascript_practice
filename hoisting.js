//variable hoisting
//no matter where you declare function and variables it always goes top while execution
var a=10;
console.log(a);//10


console.log(b);//undefined
var b=2;


//function hoisting
greet();

function greet(){
    console.log("hello world");
}


// we cannot acess function expression ---> when ever we assign a function to a variable is called function expression
var greetings=()=>{
    console.log("hello");
}
greetings();

//------------------------------or-----------------
let add=function(num1,num2){// a function with out name
    console.log(num1+num2);
}
add(2,3);