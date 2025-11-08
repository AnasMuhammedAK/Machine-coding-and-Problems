const nums = [2, 9, 1, 6];

function getMax(arr) {
  return arr.reduce(max, 0);
}
function max(acc, curr) {
  return acc > curr ? acc : curr;
}
console.log("Max : ", getMax(nums));

//OR
const maximum = nums.reduce((acc, curr) => (acc > curr ? acc : curr));
console.log(maximum); // 9
