class Node{
    constructor(data){
        this.data=data;
        this.next=null;
    }
}
let head= new Node(1);
let first=new Node(2);
let second=new Node(3);
let third=new Node(4);

head.next=first;
first.next=second;
second.next=third;

function delAtBegin(){
    if(head==null){
        console.log("list is empty");
        return;
    }
    let temp=head;
    head=head.next;
    temp=null;
}
delAtBegin();

function delAtend(){
    if(head==null){
        console.log("list is empty");
        return;
    }
    if(head.next==null){
        head=null;
        return;
    }
    let current=head;
    while(current.next.next!=null){
        current=current.next;
    }
    let end=current.next;
    end=null;
    current.next=null;
}
delAtend();

function printList(head){
   
    let current=head;
    while(current!=null){
        console.log(current.data);
        current=current.next;
    }
}
printList(head);

