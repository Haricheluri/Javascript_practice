//5 types for , for in ,for of , while ,do while
// for(let i=0;i<=10;i++)
// {
//     console.log(i);
// }


/*for in------------------------------------>
        --->1.it is commonly used for objects
        --->2.The loop variable represents the property name (key) 
              rather than the actual value.
*/
 let obj={harry:40,nikhil:30,sumanth:80};
 for(let i in obj){
    console.log(i);//it prints key not the value
    console.log(obj[i]);//it prints values
     }
 let arr=[8,2,9,7,5];
 for(let i in arr){
     console.log(i);// it prints array index not array value
     console.log(arr[i]);//it prints values
 }

/*----------------------for of --->introduced in ES6------------------
         --->loop is specifically designed for iterating over iterable objects.
*/
 const obj1={harry:40,nikhil:30,sumanth:80};
 const entr= Object.entries(obj1);//get array of key value pairs
 console.log(entr);

 for(const [k,v] of entr){
    console.log(`key: ${k},value: ${v}`);//it prints not key  the value
 }


 const arr1=[30,40,18,89,94,87];
 for(const i of arr1){
    console.log(i);
 }

//<------------------------while loop----------------------------->
let num=1;
while(num<10){
 console.log(num);
 num++;     
}
//<-----------------------do while loop--------------------------->
let sum=1;
do{
    console.log(sum);
    sum++;
}while(sum<9);
