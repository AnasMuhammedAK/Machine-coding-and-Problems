const words = ["hi", "hello", "worldwide"];
const longest = words.reduce((acc, curr) =>
  curr.length > acc.length ? curr : acc
);
console.log(longest); // "worldwide"
