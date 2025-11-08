const arr = [1, 2, 3, 4, 1, 2];
const b = [];
const c = [];
const d = [];

for (let i = 0; i < arr.length; i++) {
  if (b.indexOf(arr[i]) == -1) {
    b.push(arr[i]);
  }
}
console.log("removed array value", b);

arr.filter((dup) => {
  if (c.indexOf(arr[dup]) == -1) {
    c.push(arr[dup]);
  }
});
console.log("removed array value", c);
for (let i = 0; i < arr.length; i++) {
  if (!d.includes(arr[i])) {
    d.push(arr[i]);
  }
}
console.log("removed array value", d);
