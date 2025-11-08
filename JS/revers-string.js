
const reversString = (value) => {
  let strg = "";
  for (let i = value.length - 1; i >= 0; i--) {
    strg += value[i];
  }
  return strg;
};
console.log("reversed string", reversString("Anas"));
