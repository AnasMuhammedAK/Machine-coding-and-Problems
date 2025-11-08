const pairs = [
  ["a", 1],
  ["b", 2],
  ["c", 3],
];
const obj = pairs.reduce((acc, curr) => {
  const [key, value] = curr;
  acc[key] = value;
  return acc;
}, {});
console.log(obj); // { a: 1, b: 2, c: 3 }
