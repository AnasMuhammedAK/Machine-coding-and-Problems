const getFlateArray = (arr) => {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    if (Array.isArray(item)) result.push(...getFlateArray(item));
    else result.push(item);
  }
  return result;
};

console.log(
  "Flatted array:",
  getFlateArray([1, 2, [2, 4, 5, [4, 5, 6, [7], 2], 33], 44])
);
