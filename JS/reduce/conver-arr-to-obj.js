const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Alice" },
];

const covert = (users) =>
  users.reduce((acc, curr) => {
    acc[curr.id] = curr;
    return acc;
  }, {});

console.log("Object : ", covert(users));
