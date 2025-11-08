const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const getOccurenceCount = (fruits) => {
 return fruits.reduce((acc, curr) => {
    !acc[curr] ? (acc[curr] = 1) : ++acc[curr];
    return acc;
  }, {});
};
console.log("Count : ", getOccurenceCount(fruits));
