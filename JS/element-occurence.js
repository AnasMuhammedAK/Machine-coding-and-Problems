const arr = [1, 1, 2, 3, 1, 4,5,5,5,5,5,5,5,5];
const count = {};
for (const element of arr) {
  if (count[element]) {
    count[element] += 1;
  } else {
    count[element] = 1;
  }
}

console.log(count)
