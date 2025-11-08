function union(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}
function unionNormal(arr1, arr2) {
  let output = [];
  for (let i of arr1) {
    if (!output.includes(i)) {
      output.push(i);
    }
  }
  for (let j of arr2) {
    if (!output.includes(j)) {
      output.push(j);
    }
  }
  return output;
}
console.log(union([1, 2, 3], [2, 3, 4])); // [1, 2, 3, 4]
