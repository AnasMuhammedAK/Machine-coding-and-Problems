function findDuplicates(arr) {
  const uniqueArray = [];
  const duplicates = [];
  for (let item of arr) {
    if (uniqueArray.indexOf(item) === -1) uniqueArray.push(item);
    else duplicates.push(item);
  }
  return duplicates;
}
console.log(findDuplicates([1, 2, 2, 3, 4, 4]));
