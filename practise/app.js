let groceries = ['milk','eggs','bread'];
console.log(groceries);

groceries.push('apple');
console.log(groceries);


let removedItem = groceries.pop()
console.log(removedItem);

let code = ['e','d','o','c'];


let queue = ['alice','bob'];

queue.unshift('charlie')
console.log('before');

queue.shift();

console.log('after',queue);








let nums = [2,5,8,10,15,12];

let bigNums = nums.filter((n) => n  >=7 )
console.log(bigNums); 

// let doubleNums =[];

// let doubleNums = doubleNums.map((n) => doubleNums **2   );
// console.log(doubleNums);

let tools = ['hammer','screwdriver','drill','saw'];

tools.splice(2,1,'wrench')
console.log(tools);


let cart = ['shirt','shoes'];

console.log(cart);


let newLength = cart.push('Hat','belt');

console.log(cart);

let tool = ['hammer','screwdriver','drill','saw'];

console.log(tool);

let lastItem = cart.pop()
console.log(lastItem);


