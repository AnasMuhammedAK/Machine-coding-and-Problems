let user = {
  firstName: "Muhammed",
  lastName: "Anas",
  printFullName: function () {
    console.log(this.firstName + " " + this.lastName);
  },
};
user.printFullName(); // Muhammed Anas

let user2 = {
  firstName: "Hashir",
  lastName: "Abdullah",
  // no need to write object methode/function here also,
  // we can re-use the methode using call,apply or bind,
  //  it's called "function borrowing"
};

user.printFullName.call(user2);
// =============================================================
function greet(msg, from) {
  console.log(`Hello ${this.firstName} ${this.lastName}, ${msg} : ${from}`);
}

greet.call(user, "How are you?", "call"); // arg one bye one
greet.call(user2, "Thankyou", "call");
// =============================================================
greet.apply(user, ["How are you?", "apply"]); // arg as an array
greet.apply(user2, ["Thankyou", "apply"]);
// =============================================================
// in bind, retuen a function with this binded,then can involk later 
const getGreet1 = greet.bind(user, "How are you?", "bind"); // arg one bye one
const getGreet2 = greet.bind(user2);

getGreet1();
getGreet2("Thankyou", "bind"); // arg can pass here also
