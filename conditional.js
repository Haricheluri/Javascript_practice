//if, elseif, else, switch
let num=5;
if (num>0){
    console.log("positive number");
}
else{
    console.log("negative number")
}


let marks=24;
let grade;
if(marks>90){
    grade='A';
}
else if(marks>80){
    grade='B';
}
else if(marks>70){
    grade='C';
}
else if(marks>60){
    grade='D';
}
else if(marks>50){
    grade='E';
}
else{
   grade='F';
}
console.log("Grade of student is",grade);
//switch

let dayNumber = 2;
switch (dayNumber) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Another day");
}
