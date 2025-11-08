function Automobile(name, company) {
  this.name = name;
  this.company = company;
  this.iam = function iam() {
    console.log(`Hello, I'm ${this.name}, manufactured by ${this.company}`);
  };
}

const myAutomobile = new Automobile("Ignis", "Suzuki");
console.log(myAutomobile);

// Adding a method to Automobile's prototype
Automobile.prototype.sayAboutMe = function () {
  console.log(`Hello, I'm ${this.name}, manufactured by ${this.company}`);
};
myAutomobile.sayAboutMe();

// ✅ Here, sayAboutMe is not inside each object — it’s shared via Automobile.prototype.
// ✅ This saves memory and makes the method available to all instances.

//+++++++++++++++++++++++++++++++++++++
// Inheritance
function Powers(power) {
  this.power = power;
}

Powers.prototype.getPower = function () {
  console.log(`I have ${this.power}!`);
};
const myPower = new Powers("900 BHP Power");

// ✅ Step 1: Save the existing prototype (with sayAboutMe)
const oldProto = Automobile.prototype;

// ✅ Step 2: Create inheritance properly
Automobile.prototype = Object.create(Powers.prototype);

// ✅ Step 3: Copy old methods back
Object.assign(Automobile.prototype, oldProto);

// ✅ Step 4: Fix the constructor
Automobile.prototype.constructor = Automobile;

const myNewAutomobile = new Automobile();

myNewAutomobile.name = "Polo GT";
myNewAutomobile.company = "Wolswagon";
myNewAutomobile.power = "100 BHP Power";
myNewAutomobile.getPower();
myNewAutomobile.sayAboutMe();
myNewAutomobile.iam();
myPower.getPower();
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// Chaining
// Automobile -> Power -> Object.prototype -> null
