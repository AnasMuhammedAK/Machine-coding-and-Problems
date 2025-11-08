const users = [
  { firstName: "John", lastName: "Doe", age: 28 },
  { firstName: "Jane", lastName: "Smith", age: 34 },
  { firstName: "Alice", lastName: "Johnson", age: 22 },
  { firstName: "Bob", lastName: "Williams", age: 41 },
  { firstName: "Charlie", lastName: "Brown", age: 22 },
];

function getGroup(acc, curr) {
  if (!acc[curr.age]) acc[curr.age] = [];
  acc[curr.age].push(curr);
  return acc;
}
function getCount(acc, curr) {
  if (!acc[curr.age]) acc[curr.age] = 0;
  ++acc[curr.age];
  return acc;
}
function getName(acc, curr) {
  if (curr.age < 25) acc.push(curr.firstName);
  return acc;
}

// 1).gouping with age
const group = users.reduce(getGroup, {});
console.log(group);

// 2).counting same age group
const count = users.reduce(getCount, {});
console.log(count);

// 3).get first names of user having age < 25
const names = users.reduce(getName, []);
console.log(names);
