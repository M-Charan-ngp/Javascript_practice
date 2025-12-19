
let name1 = "Sanjay";
let name2 = name1;
name2 = "Charan";

console.log(name1); 
console.log(name2); 

let user1 = { name: "Sanjay", age: 25 };
let user2 = user1; 

user2.name = "Charan"; 

console.log(user1.name); 
console.log(user2.name);



function leak() {
  message = "Garbage"; 
}


const largeData = new Array(1000000).fill("charan");

const intervalId = setInterval(() => {
  console.log("Still running...");
}, 1000);

clearInterval(intervalId);
const memory = process.memoryUsage();

console.log({
  rss: `${(memory.rss / 1024 / 1024).toFixed(2)} MB`,           
  heapTotal: `${(memory.heapTotal / 1024 / 1024).toFixed(2)} MB`, 
  heapUsed: `${(memory.heapUsed / 1024 / 1024).toFixed(2)} MB`,   
  external: `${(memory.external / 1024 / 1024).toFixed(2)} MB`   
});