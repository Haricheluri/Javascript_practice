let fn="Allu";
console.log(fn.length);

//strings as ojects
let full= new String("Ram Charan");
console.log(typeof(full));//object

//Always use simple string declaration than objects time is less

//comparing two objects is always false ==, ===
let txt="Hello Hello Hello Jhon!!";
const rs= txt.replace("Hello","Hi");//.replace
console.log(rs);
const ra=txt.replaceAll("Hello","Hi");//.replaceAll
console.log(ra);
const sp =txt.split(" ");//.split(",")
console.log(sp);
const s=txt.repeat(5);//.repeat(n)
console.log(s);


//trim---remove extra white spaces 1.trimStart 2.trimEnd
let p="   vnvhgjgjfy  "
console.log(p.trim());
console.log(p.trimStart());
console.log(p.trimEnd());
let a="good";
let b="morning";
const c= a.concat(b);
console.log(c);

//extract acess
// let txt="Hello Hello Hello Jhon!!";
console.log(txt.charAt(2));//alphabet
console.log(txt.charCodeAt(2));//ascii
console.log(txt.at(2));//same as charAt came in ES6 negative indexing also possible
console.log(txt.at(-3));
console.log(txt[2]);
txt[2]=3;//string are immutable so we cannot change the value and no error
console.log(txt);

//slicing
console.log(txt.slice(2,9));//negative index present
//substr --->sunstring same as slicing  negative index is not present
console.log(txt.substr(2,9));
//toLowerCase //toUpperCase
console.log(txt.toLowerCase());
console.log(txt.toUpperCase());
//indexOf--->gives index of alphabet

