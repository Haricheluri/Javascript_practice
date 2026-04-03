class book{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }
    getinfo(){
       return this.name,this.email;
    }
    printDetails()
    {
        console.log(`Name and Email ${this.name} ,${this.email}`);
    }
}
const cust=new book("h","h@gmail.com");
const cust1=new book("k","k@gmail.com");
cust.printDetails();
console.log(cust.getinfo());
cust1.printDetails();
console.log(cust1.getinfo());