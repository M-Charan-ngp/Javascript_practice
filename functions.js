const team = {
  name: "Frontend Avengers",
  members: ["Alice", "Bob"],
  
  printMembers: function() {
    this.members.forEach((member) => {
      console.log(`${member} is part of ${this.name}`);
    });
  },

  printName: () => {
    console.log(`Team Name: ${this.name}`); 
  }
};

team.printMembers();
team.printName();


//Function act Like Class
function createBankCounter(initialBalance) {
  let balance = initialBalance;
  return {
    deposit: (amount) => {
      balance += amount;
      console.log(`Deposited: ${amount}. Balance: ${balance}`);
    },
    withdraw: (amount) => {
      if (amount > balance) return console.error("Insufficient funds!");
      balance -= amount;
      console.log(`Withdrew: ${amount}. Balance: ${balance}`);
    },
    getBalance: () => balance
  };
}

const myAccount = createBankCounter(100);
myAccount.deposit(50); 
myAccount.withdraw(30); 
console.log(myAccount.balance); //Undefined

const prices = [10, 20, 30, 40];

const discountedPrices = prices.map(price => price * 0.9);

function buildUser(name = "Guest", role = "Viewer", ...permissions) {
  return {
    name,
    role,
    permissions,
    createdAt: new Date()
  };
}

console.log(buildUser("Arun", "Admin", "read", "write", "delete"));