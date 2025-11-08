function sumArray(arr) {
  let n = arr.length,
    i = 0,
    sum = 0;
  while (i < n) {
    sum += arr[i];
    i++;
  }
  return sum
}
console.log(sumArray([1, 2, 3, 4]));
