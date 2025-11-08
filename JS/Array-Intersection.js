console.log(intersection([1, 2, 3], [2, 3, 4])); // [2, 3]
console.log(normalIntersection([1, 2, 3], [2, 3, 4])); // [2, 3]

function intersection(arr1, arr2) {
  return arr1.filter((value) => arr2.includes(value));
}
function normalIntersection(arr1, arr2) {
  let output = [];
  for (let i of arr1) {
    for (let j of arr2) {
      if (i === j) {
        output.push(i || j);
        break;
      }
    }
  }
  return output;
}
