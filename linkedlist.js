class node{
    constructor(data){
        this.data=data;
        this.next=null;
    }
}
let head= new node(1);
let first= new node(2);
let third = new node(3);

//connecting
head.next=first;
first.next=third;

// function search(head,key){
//     current=head;
//     while(current !=null)
//     {
//         if(current.data==key)
//            return true;
//         current=current.next;
//     }
//    return false;
// }
// const result=search(head,2);
// result==true ? console.log("key Found"):console.log("key not found");




// function insertionBegin(data){
//  let newnode=new node(data);
//  newnode.next=head;
//  head=newnode;
// }
// insertionBegin(10);

// function middle(prev,data){
//     let newnode=new node(data);
//     newnode.next=prev.next;
//     prev.next=newnode;
// }
// middle(first,10);


// function insertAtEnd(data) {
//     let new_node = new node(data);
//     if (head === null) {
//         head = new_node;
//         return;
//     }
//     let current = head;
//     while (current.next !== null) {
//         current = current.next;
//     }
//     current.next = new_node;
// }
// insertAtEnd(1);


// function traverseLinkedlist(head){
//     let current =head;
//     while(current.next!=null){
//         console.log(current.data);
//         current=current.next;
//     }
// }
// traverseLinkedlist(head);



