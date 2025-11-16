"use strict";

// 1) THIS BINDING — DEFAULT
function defaultBinding() {
  console.log("Default binding (strict mode):", this); // undefined
}
defaultBinding();

// 2) IMPLICIT BINDING
const user = {
  name: "Omar",
  sayHi() {
    console.log("Implicit binding:", this.name);
  },
};
user.sayHi();

// 3) EXPLICIT BINDING — call / apply / bind
function greet(msg, suffix) {
  console.log(`Explicit binding (${msg}${suffix}) =>`, this.name);
}

greet.call({ name: "Sara" }, "Hello", "!");
greet.apply({ name: "Sara" }, ["Welcome", "!!"]);

const boundGreet = greet.bind({ name: "Sara" });
boundGreet("Hi", "!!!");

// 4) NEW BINDING — Constructor
function Person(name) {
  this.name = name;
}
const p = new Person("Ali");
console.log("New binding:", p.name);

// 5) CONSTRUCTOR PATTERN + METHODS
function Animal(type, sound) {
  this.type = type;
  this.sound = sound;

  this.speak = function () {
    console.log(`${this.type} says ${this.sound}`);
  };
}

const dog = new Animal("Dog", "Woof");
dog.speak();

// 6) METHOD BORROWING USING call
const car1 = {
  brand: "BMW",
  show() {
    console.log("Car:", this.brand);
  },
};

const car2 = { brand: "Audi" };
car1.show.call(car2);

// 7) PROTOTYPE CHAIN
const basicUser = { name: "Ahmed" };
console.log("Prototype of basicUser:", Object.getPrototypeOf(basicUser));

// 8) PROTOTYPE METHOD
Person.prototype.sayHi = function () {
  console.log("Hi, I'm " + this.name);
};

const p1 = new Person("Lina");
p1.sayHi();

// 9) PROTOTYPE INHERITANCE
const animal = {
  move() {
    console.log("Animal moving...");
  },
};

const cat = { sound: "Meow" };
cat.__proto__ = animal;
cat.move();

// 10) FULL WORKING EXAMPLE
function User(name, age) {
  this.name = name;
  this.age = age;
}

User.prototype.intro = function () {
  console.log("Hi, I'm " + this.name);
};

const u1 = new User("Nour", 22);
u1.intro();

const temp = { name: "Khaled" };
u1.intro.call(temp);

const introBound = u1.intro.bind({ name: "Omar" });
introBound();

console.log("Prototype check:", Object.getPrototypeOf(u1) === User.prototype);

// 11) THIS INSIDE ARROW FUNCTIONS (inherits parent this)
const arrowObj = {
  name: "Mona",
  show: function () {
    const arrow = () => console.log("Arrow this:", this.name);
    arrow();
  },
};
arrowObj.show();

// 12) LOST THIS PROBLEM & FIX WITH BIND
const button = {
  label: "Click",
  click() {
    console.log("Button:", this.label);
  },
};

setTimeout(button.click, 500); // lost this
setTimeout(button.click.bind(button), 800); // fixed

// 13) CALL WITH ARGUMENTS LIST
function add(a, b, c) {
  console.log("Sum:", a + b + c);
}
add.call(null, 1, 2, 3);

// 14) APPLY WITH ARRAY ARGUMENTS
const nums = [5, 9, 1];
add.apply(null, nums);

// 15) BIND TO CREATE PRE-FILLED FUNCTION
const add10 = add.bind(null, 10);
add10(5, 5);

// 16) CHAINING PROTOTYPES (multi-level)
const base = { a: 1 };
const mid = { b: 2 };
const top = { c: 3 };

mid.__proto__ = base;
top.__proto__ = mid;

console.log(top.a, top.b, top.c);

// 17) OBJECT.CREATE FOR CLEAN PROTOTYPES
const shape = {
  type: "generic",
  describe() {
    console.log("Shape:", this.type);
  },
};

const circle = Object.create(shape);
circle.type = "circle";
circle.describe();

// 18) CONSTRUCTOR + SHARED PROTOTYPE METHODS
function Product(name, price) {
  this.name = name;
  this.price = price;
}

Product.prototype.discount = function (amount) {
  console.log(`${this.name} new price: ${this.price - amount}`);
};

const phone = new Product("iPhone", 1000);
phone.discount(200);

// 19) METHOD BORROWING FOR ARRAY-LIKE OBJECTS
const arrayLike = {
  0: "A",
  1: "B",
  length: 2,
};

const realArray = Array.prototype.slice.call(arrayLike);
console.log(realArray);

// 20) CHECKING PROTOTYPE CHAIN
console.log(Object.getPrototypeOf(circle) === shape);
