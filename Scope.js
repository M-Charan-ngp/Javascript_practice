//Scope
//Global
const Name = "Charan";
var Counter = 0;

function logGlobal() {
  
  console.log(`Inside function: The Name is ${Name}`);
  Counter++;
}

logGlobal();
console.log(`Outside function: The counter is ${Counter}`);

function createImplicitGlobal() {
  implicit_Global = "implicit global!";
}
try
{
    console.log(implicit_Global);
}catch(e){
    console.log(e);
}

//Function

function calculateArea(length, width) {
  const area = length * width;

  var varKeyword = "I am function-scoped 'var'";

  console.log(`\nFunction Scope: Area is ${area}`);

  if (area > 100) {
    console.log(`Function Scope: Inside block, var is ${varKeyword}`);
  }
  function logDetails() {
    console.log(`Nested Function Scope (Closure): Area is ${area}`);
  }
  logDetails();

  return area;
}

calculateArea(10, 5);

try {
   //console.log(area);
   console.log(varKeyword);
} catch (e) {
   console.error(e.message);
}

//Block

function processData(data) {
  if (data > 50) {
    let statusMessage = "Data is large.";
    const limit = 100;
    var legacyValue = 999;

    console.log(`\n8. Block Scope: Inside if-block: ${statusMessage}`);
  }
  try {
     console.log(statusMessage); 
  } catch (e) {
     console.error(e.message);
  }
  console.log(`Block Scope: Outside if-block, 'var' is accessible: ${legacyValue}`);
}

processData(75);
for (let i = 0; i < 2; i++) {
  const loopConstant = `Iteration ${i}`;
  console.log(`Loop Block Scope: ${loopConstant}`);
}

try {
  console.log(i);
  
} catch (e) {
  console.error(e.message);
}

//Closure
function createCounter() {
  let count = 0;
  return function increment() {
    count = count + 1;
    return count;
  };
}

const myCounter = createCounter(); 

console.log('\nClosure Example: ' + myCounter()); 
console.log('Closure Example: ' + myCounter()); 
console.log('Closure Example: ' + myCounter()); 

function hoistingExample() {
  console.log(`\nHoisting Var before definition ${a}`);
  var a = 10;
  console.log(`Hoisting Pitfall: Var after declaration: ${a}`);
}
hoistingExample();

function tdzExample() {
  try {
    let b = 20;
  } catch (e) {
    console.error(`18. TDZ: Let before declaration throws: ${e.message}`);
  }
}
tdzExample();