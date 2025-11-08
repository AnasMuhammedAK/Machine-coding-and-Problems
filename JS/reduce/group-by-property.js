const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 25 },
  { name: "Eve", age: 30 },
];

const getGroup = (arr) =>
  arr.reduce((acc, curr) => {
    if (!acc[curr.age]) acc[curr.age] = [];
    acc[curr.age].push(curr);
    return acc;
  },{});

console.log("Group : ", getGroup(users));
