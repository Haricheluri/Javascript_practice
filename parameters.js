//default parameters
//before Es6
function sum(a,b){
 b= (b==undefined)?1:b;
 console.log(a+b);
}
sum(2);

//after Es6
function su(a,b=1){
    console.log(a+b);
}
su(2,4);
su(2);
