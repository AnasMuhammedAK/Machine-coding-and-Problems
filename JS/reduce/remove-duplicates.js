const arr = [1, 2, 2, 3, 4, 4];

const getUniqueArray = (arr) =>
  arr.reduce((acc, curr) => {
    if (!acc.includes(curr)) acc.push(curr);
    return acc;
  }, []);
console.log("Unique : ", getUniqueArray(arr));
