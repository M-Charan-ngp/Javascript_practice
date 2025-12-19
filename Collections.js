//Array:
const inventory = [
  { id: 1, name: 'Laptop', price: 1200, category: 'Electronics' },
  { id: 2, name: 'Chair', price: 200, category: 'Furniture' },
  { id: 3, name: 'Mouse', price: 25, category: 'Electronics' }
];

const electronics = inventory.filter(item => item.category === 'Electronics');
console.log(typeof(inventory));
console.log(electronics);
const pricesWithTax = inventory.map(item => ({
  ...item,
  totalPrice: item.price * 1.1
}));

console.log(pricesWithTax);

const totalCost = inventory.reduce((sum, item) => sum + item.price, 0);
console.log(`Total:${totalCost}`);

const mouse = inventory.find(item => item.name === 'Mouse');
//console.log(` Mouse${mouse}`);

console.log(`Mouse: ${JSON.stringify(mouse)}`);

const hasExpensiveItems = inventory.some(item => item.price > 1000);
console.log(`Expensive Item Present or not:${hasExpensiveItems}`);

const allAboveTen = inventory.every(item => item.price > 10);
console.log(`Minimum price is greater than 10 :${allAboveTen}`);


const fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
const citrus = fruits.slice(1, 3);

console.log(citrus);
console.log(fruits); 

let nested = [[1,2],[2,3],[3,4],[4,5],[5,6]];
const flat = nested.reduce((arr, current) => {
  return arr.concat(current);
}, []);

console.log(flat);

//Sets
const userIds = [101, 102, 101, 105, 102];

const uniqueIds = new Set(userIds); 
uniqueIds.add(110);
console.log(uniqueIds);
console.log(uniqueIds.size);
console.log(uniqueIds.has(101));
uniqueIds.delete(105);
console.log(uniqueIds.size);


//Maps

const userRoles = new Map();
const userObj = { name: 'Alice' };
console.log(typeof(userRoles));

userRoles.set(userObj, 'Admin');
userRoles.set('guest_1', 'Editor');

console.log(userRoles.get(userObj));

for (let [user, role] of userRoles) {
  console.log(`${user} has role: ${role}`);
}

userRoles.clear();