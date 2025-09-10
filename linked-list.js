class Node {
    constructor(value) {
        this.value = value;
        this.nextNode = null;
        value = null;
    }
}

export class LinkedList {
    constructor() {
        this.length = 0;
        this.head = null;
        this.tail = null;
    }

    // add new node to end of list
    append(value) {
        const newNode = new Node(value);

        if(this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            let currentNode = this.head;

            while(currentNode.nextNode) {
                currentNode = currentNode.nextNode;
            }

            currentNode.nextNode = newNode;
        }

        this.length++;
    }

    // add new node to start of list:
    prepend(value) {
        const newNode = new Node(value);

        if(this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.nextNode = this.head;
            this.head = newNode;
        }

        this.length++;
    }

    size() {
        return this.length;
    }

    findHead() {
        return this.head;
    }

    findTail() {
        return this.tail;
    }

    // find node at given index:
    at(index) {
        let currentNode = this.head;
        let count = 0;

        while(count < index) {
            count++;
            currentNode = currentNode.nextNode;
        }

        return currentNode;
    }

    // remove last node from list:
    pop() {
        let currentNode = this.head;
        let previousNode = null;

        while(currentNode.nextNode) {
            previousNode = currentNode;
            currentNode = currentNode.nextNode;
        }

        if(previousNode) {
            previousNode.nextNode = null;
            this.tail = previousNode;
        } else {
            this.head = null;
            this.tail = null;
        }

        this.length--;
    }

    // returns true if value is in list:
    contains(value) {
        let currentNode = this.head;

        while(currentNode) {
            if(currentNode.value === value) return true;
            currentNode = currentNode.nextNode;
        }
        return false;
    }

    // returns index of node containing value:
    find(value) {
        let currentNode = this.head;
        let index = 0;

        while(currentNode) {
            if(currentNode.value === value) return index;
            currentNode = currentNode.nextNode;
            index++;
        }
        
        return null;
    }

    // convert list to string:
    toString() {
        let currentNode = this.head;
        let result = '';

        while(currentNode) {
            result += `( ${currentNode.value} ) -> `;
            currentNode = currentNode.nextNode;
        }

        return result + `null`;
    }

    // insert new node at index:
    insertAt(value, index) {
        const newNode = new Node(value);
        let currentNode = this.head;
        let previousNode;
        let currentIndex = 0;

        if(index < 0 || index > this.length) return false;

        if(index === 0) {
            newNode.nextNode = currentNode;
            this.head = newNode;
            return true;
        } else {
            while(currentIndex < index) {
                currentIndex++;
                previousNode = currentNode;
                currentNode = currentNode.nextNode;
            }
            newNode.nextNode = currentNode;
            previousNode.nextNode = newNode;
        }
        this.length++;
        return true;
    }

    // remove node at index:
    removeAt(index) {
        let currentNode = this.head;
        let previousNode;
        let currentIndex = 0;

        if(index < 0 || index >= this.length) return null;

        if(index === 0) {
            this.head = currentNode.nextNode;
        } else {
            while(currentIndex < index) {
                currentIndex++;
                previousNode = currentNode;
                currentNode = currentNode.nextNode;
            }
            
            previousNode.nextNode = currentNode.nextNode;
        }

        this.length--;
        return currentNode.value + " was removed";
    }
}
