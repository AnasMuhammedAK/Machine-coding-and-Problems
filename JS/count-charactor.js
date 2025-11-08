const countChar = (str, char) => {
  let count = 0; // initialize count
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      count++;
    }
  }
  return count;
};

console.log(countChar("hello ajilo llilli", "l")); // Output: 8
