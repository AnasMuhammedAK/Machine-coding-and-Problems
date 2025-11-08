const maxNumber = (array) => {
  let max = array[0];
  let min = array[0];
  array.forEach((element) => {
    if (element > max) max = element;
    if (element < min) min = element;
  });
  return {
    max,
    min,
  };
};

console.log("Max-min", maxNumber([3, 67, 2, 8, 4, 64, 43]));
