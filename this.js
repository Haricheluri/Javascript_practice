// console.log(this);//points to window object
"use strict";
console.log(this);//points to undefined



//this inside object points to that object
// const obj={
//     n:[1,2,3,45],
//     f:function(){
//         console.log(this);
//     }
// }
// obj.f();


//inside arrow functions
const obj1={
    x:10,
    b:()=>{
        console.log(this);//global object
    }
}
obj1.b();
//arrow functions donot have own this . it retains value of this of  enclosing lexical context