console.log("Script Start"); 

setTimeout(() => {
  console.log("setTimeout (Macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1"); 
}).then(() => {
  console.log("Promise 2"); 
});

const getUserData = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true; 
      if (success) {
        resolve({ id, username: "charan", role: "dev" });
      } else {
        reject(new Error("Failed to reach Data"));
      }
    }, 0);
  });
};


async function fetchuserData() {
  try {
    const user = await getUserData(101);
    console.log("Logged in as:", user.username);
  } catch (error) {
    console.error("Dashboard Load Failed:", error);
  } finally {
    console.log("Finished User fetch");
  }
}

fetchuserData();

const getRoleData = (id) => {
  return new Promise((resolve, reject) => {
      const success = true; 
      if (success) {
        resolve({ id, username: "alter", role: "mat" });
      } else {
        reject(new Error("Failed to reach role Database"));
      }
  });
};

async function fetchRoleData() {
  try {
    const user = await getRoleData(101);
    console.log("Logged in as:", user.username);
  } catch (error) {
    console.error("Dashboard Load Failed:", error);
  } finally {
    console.log("Finished Role fetch");
  }
}

fetchRoleData(220);

console.log("Script End"); 