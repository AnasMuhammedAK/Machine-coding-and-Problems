//1).Real-life Example (API call simulation)
console.log("----------------------------");
function fetchUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = { name: "John", age: 25 };

      if (!user.name) reject("user not found");
      resolve(user);
    }, 2000);
  });
}

fetchUser()
  .then((user) => console.log("User fetched:", user))
  .catch((err) => console.error("Error:", err))
  .finally(() => console.log("Done fetching user"));
// ========================================================================
//2).Promise Chaining
function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 1, name: "Alice" }), 1000);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Post 1", "Post 2"]), 1000);
  });
}

//=> Chain promises for get user posts
getUser()
  .then((user) => {
    console.log("User:", user);
    return getPosts(user.id);
  })
  .then((posts) => console.log("Posts:", posts))
  .catch((err) => console.error("Error:", err));
// ========================================================================
// 3).Promise methodes
//    a). all
const p1 = Promise.resolve(10);
const p2 = new Promise((resolve) => setTimeout(() => resolve(20), 1000));
const p3 = Promise.resolve(30);
const p4 = Promise.reject("Rejected");

// paralle call
Promise.all([p1, p2, p3, p4])
  .then((values) => console.log("Values :", values))
  .catch((error) => console.log("Error :", error));

// sequential call
p1.then(() => p2)
  .then(() => p3)
  .then((res) => console.log("res:", res))
  .catch((err) => console.log("Error :", err))
  .finally(() => console.log("finished....."));
// ========================================================================

//4).Using asyn/await
async function run() {
  try {
    await p1;
    await p2;
    await p4;
    const res = await p3;
    console.log("res:", res);
  } catch (err) {
    console.log("Error:", err);
  } finally {
    console.log("finished.....");
  }
}
run();
