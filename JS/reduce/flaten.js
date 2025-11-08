const arr = [9, [1, 2], [3, [2, 3, 4, [6, 7]]], [5]];

function getFlaten(arr) {
  return arr.reduce(flat, []);
}
function flat(acc, curr) {
  if (Array.isArray(curr)) {
    acc.push(...getFlaten(curr)); // recursion
  } else {
    acc.push(curr);
  }
  return acc;
}

console.log("Flate Array : ", getFlaten(arr));

