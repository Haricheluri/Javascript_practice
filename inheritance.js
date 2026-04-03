class book{
    constructor(name,cost)
    {
        this.name=name;
        this.cost=cost;
    }
    printDetails(){
        console.log(`${this.name} ${this.cost}`);
    }
}
class book1 extends book{
    constructor(name,cost,author){
        super(name,cost);
        this.author=author;
    }
    printDetails(){
        super.printDetails();
        console.log(`${this.name} ${this.cost} ${this.author}`);
    }
}
const v=new book1("python","23","nikhil");
v.printDetails();
console.log(v);