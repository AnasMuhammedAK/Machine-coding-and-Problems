const jwt = require("jsonwebtoken");

const secret = "SECRET";
const token = jwt.sign({ id: 1, name: "anas", place: "cherur" }, secret, {
  expiresIn: "1h",
});
console.log(token);

const decode = jwt.verify(token, secret);
console.log(decode);
