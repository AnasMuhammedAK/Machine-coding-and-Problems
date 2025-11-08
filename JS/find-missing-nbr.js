function findMissing(arr) {
  const n = arr.length + 1; // 1 for missed number
  const exactSum = (n * (n + 1)) / 2; // sum of n numbers
  const currentSum = arr.reduce((a, b) => a + b, 0);
  return exactSum - currentSum;
}

console.log(findMissing([1, 2, 3, 4, 5, 7])); // 4
