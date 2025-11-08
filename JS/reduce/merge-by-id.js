const getAveragegAge = (arr) =>
  arr.reduce((acc, curr) => acc + curr.age, 0) / arr.length;
console.log("Average : ", getAveragegAge(people));

const a = [{ id: 1, name: "John" }];
const b = [{ id: 1, age: 25 }];
const merged = a.reduce((acc, curr) => {
  const match = b.find((item) => item.id === curr.id);
  return [...acc, { ...curr, ...match }];
}, []);

console.log(merged); // [{ id: 1, name: 'John', age: 25 }]
