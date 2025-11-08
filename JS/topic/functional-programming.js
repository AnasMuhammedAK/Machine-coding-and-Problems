const radius = [2, 4, 5, 6, 7];

const area = (r) => Math.PI * r * r;
const circumfrence = (r) => Math.PI * 2 * r;
const diameter = (r) => 2 * r;

const calculate = (radius, logic) => {
  const result = [];
  let i = 0;

  while (i < radius.length) {
    result.push(logic(radius[i]));
    i++;
  }

  return result;
};

console.log("area : ", calculate(radius, area));
console.log("area : ", radius.map(area));
console.log("circumfrence : ", calculate(radius, circumfrence));
console.log("diameter : ", calculate(radius, diameter));

// similar to map polifill
Array.prototype.calculate = function (logic) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(logic(this[i], i));
  }
  return result;
};
console.log("area : ", radius.calculate(area));
radius.calculate((item, index) => console.log(index, item));
