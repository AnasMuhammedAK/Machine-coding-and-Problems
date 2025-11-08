const nums = [2, 4, 6, 8];

function getSum(arr) {
  return arr.reduce(sum, 0);
}

function sum(acc, curr) {
  console.log(acc, curr);
  acc = acc + curr;
  return acc;
}
console.log("Sum : ", getSum(nums));

//OR
const total = nums.reduce((acc, curr) => acc + curr, 0);
console.log(total); // 20
