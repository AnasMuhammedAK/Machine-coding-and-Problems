function fibonacci(n) {
  let a = 0,
    b = 1,
    output = [];
  for (let i = 0; i < n; i++) {
    output.push(a);
    // a = b;
    // b = a + b;
    [a, b] = [b, a + b];
  }
  return output;
}
console.log(fibonacci(5)); // [0, 1, 1, 2, 3]
