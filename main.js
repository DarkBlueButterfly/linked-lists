import { LinkedList } from "./linked-list.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());

// Additional tests:
list.pop();
console.log(list.toString());

console.log(list.at(3));
console.log(list.contains("dog"));
console.log(list.findTail());
console.log(list.findHead());
list.prepend("puppy");
console.log(list.toString());
console.log(list.size());

console.log(list.removeAt(4));
console.log(list.toString());
list.insertAt("kittens", 4);
console.log(list.toString());
console.log(list.findHead());
