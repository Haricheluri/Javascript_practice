// const user={
//     names:["john","k","l"],
//     age:[1,2,3],
//     add:function(){
//         console.log("add");
//     }
// }
// console.log(user.names);
// user.add();
// user['add']();
// function property(p){
//   console.log(user[p]);
// }
// property("age");


const u={
  n:['a','b','c','d','e','f'],
  a:[1,2,3,4,5,6,7],
  b:function(p)
  {
    console.log(u[p]);
  }
}
u.b("a");


u.n="alice";
console.log(u.n);
u.a=[1,2,3];
console.log(u.a);
u.a="hello";
console.log(u.a);
console.log(u);
//setting new value in object
u.hob=[1,6,78];
console.log(u);