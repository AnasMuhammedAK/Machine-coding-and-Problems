const nums = [1, 2, 2, 3, 3, 3];
const freq = nums.reduce((acc, curr) => {
  acc[curr] = (acc[curr] || 0) + 1;
  return acc;
}, {});
console.log(freq); // { 1: 1, 2: 2, 3: 3 }
