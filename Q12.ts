// 12. Program to reverse linked list.

// Node definition
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// Linked List definition
class LinkedList {
    constructor() {
        this.head = null;
    }

    // Insert node at end
    insert(data) {
        let newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
            return;
        }

        let temp = this.head;
        while (temp.next !== null) {
            temp = temp.next;
        }
        temp.next = newNode;
    }

    // Reverse linked list
    reverse() {
        let prev = null;
        let current = this.head;
        let next = null;

        while (current !== null) {
            next = current.next;   // store next
            current.next = prev;   // reverse link
            prev = current;        // move prev
            current = next;        // move current
        }

        this.head = prev;
    }

    // Display list
    display() {
        let temp = this.head;
        let result = "";
        while (temp !== null) {
            result += temp.data + " -> ";
            temp = temp.next;
        }
        console.log(result + "null");
    }
}

// Usage
let list = new LinkedList();
list.insert(10);
list.insert(20);
list.insert(30);
list.insert(40);

console.log("Original List:");
list.display();

list.reverse();

console.log("Reversed List:");
list.display();


// Output :

// Original List:
// 10 -> 20 -> 30 -> 40 -> null
// Reversed List:
// 40 -> 30 -> 20 -> 10 -> null