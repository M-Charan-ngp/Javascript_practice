const user = {
  name: "charan",
  age: 21,
  "current-location": "Chennai"
};
console.log(user);

const user2 = new Object();
user2.name = 'sanjay';
user2.age = 24;
user2['current-location'] = "Chennai";
console.log(user2);
const student = Object.create(user);
student.course = "MCA";
console.log(student);
console.log(student.name);
console.log(student.age);
console.log(Object.getPrototypeOf(student));
console.log(student.hasOwnProperty('course'));
console.log(student.hasOwnProperty('name'));

//accessing
const keys = Object.keys(user);

const values = Object.values(user);

for (const [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}

const name1 = { first: 'charan',
    last: 'M'
 };

let name = "charan";
let age = 0;

const userUpdate = { name: "Alice", age: 30, country: "Canada" };

({ name, age } = userUpdate);

console.log(name); 
console.log(age); 

 //objects methods
Object.freeze(name1);
name1.first = 'sanjay'; 
console.log(name1);
const name2 = { first: 'charan',
    last: 'M'
 };

 
 Object.seal(name2);
 name2.first = "sanjay"
 console.log(name2);
delete name2.last;
console.log(name2);

const ob1 = { a: 1 };
const ob2 = { d: 3 };
const ob3 = { b: 2, c: 3 };

const merged = Object.assign(ob1, ob2, ob3);
console.log(merged);

const { first: fname, last: lname } = name1;
