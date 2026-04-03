//takes array elements into individual arguments
function sum(a,b){
    return a+b;
}
const arr=[2,3];
const result=sum(...arr);
const obj={...arr};
console.log(result);
console.log(obj);