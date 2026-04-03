// var a=10;
// var b=10;
// console.log("hello world",a+b);     
/* 8 types of data types
primitive
number
string
boolean
null
undefined
BigInt
symbol
non primitive
object : object,array
*/
//number which are greater than 2power53 -1
let salary=BigInt("254664836783797846879578");// or it can be represented in let salary=18675676878686586377n;
console.log(salary);

/* In JavaScript, Symbol is a primitive data type introduced in ES6. Symbols are unique and
 immutable, making them useful for creating unique property keys in objects to avoid property name conflicts.*/

//You can create a Symbol using the Symbol() function. Each call to Symbol() returns a unique symbol:

const sym2 = Symbol("description");
console.log(sym2); // Symbol(description)
console.log(typeof(sym2));