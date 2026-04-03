//call_apply_bind--->manipulate this keyword or function sharing
const user={
    firstName:"hari",
    secondName:"haran",
    printDetails:function(color="orange"){
        console.log(`my name is:${this.firstName} ${this.secondName} my favorite color is :${color}`);
    }

}
const user2={
    firstName:"akshaya",
    secondName:"sree",
}
// user.printDetails();
// user.printDetails("black");
// user.printDetails.call(user2);//this points to user2
user.printDetails.call(user2,"black");
//apply same as call but parameters put in array 
user.printDetails.apply(user2,["black"]);
//bind same as above too but makes a copy and return 
const copy=user.printDetails.bind(user2,"black");
copy();