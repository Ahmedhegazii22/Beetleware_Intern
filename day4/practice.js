"use strict";
// console.log(this); // window (browser) — undefined (strict mode)
// const user = {
//   name: "Ahmed",
//   sayHi() {
//     console.log(this.name); // Ahmed
//   },
// };
// user.sayHi();
// // x = 8;    refrence error in strict mode
// ////////////////////////////////////
// //////////////////////////// CALL ///////////////
// // function sayName() {
// //   console.log(this.name);
// // }

// // const person = { name: "Ahmed" };

// // sayName.call(person); // Ahmed

// //////////////////////////// APPLY ///////////////
// function introduce(age, job) {
//   console.log(`${this.name}, ${age}, ${job}`);
// }

// const person = { name: "Sara" };

// introduce.apply(person, [22, "Developer"]);

// //////////////////////////// BIND ///////////////
// function sayHi() {
//   console.log(this.msg);
// }

// const obj = { msg: "Hello!" };

// const hi = sayHi.bind(obj);

// hi(); // Hello!
//////////////////////////// OOP /////////////
// const user = {
//   name: "Ahmed",
// };

// console.log(user.__proto__); // Prototype of Object

// console.log(user.toString());
// // Object.prototype
// const animal = {
//   eats: true,
// };

// const dog = {
//   barks: true,
// };

// dog.__proto__ = animal;

// console.log(dog.barks); // true
// console.log(dog.eats); // true
// ///////////////// Constructor ///////
// // function Person(name, age) {
// //   this.name = name;
// //   this.age = age;
// // }

// // const p1 = new Person("Ali", 20);
// // console.log(p1);

// /////////// funs with prototype
// // function Person(name, age) {
// //   this.name = name;
// //   this.age = age;
// // }

// // Person.prototype.sayHi = function () {
// //   console.log("Hi " + this.name);
// // };

// // const p1 = new Person("Ahmed", 22);
// // p1.sayHi(); // Hi Ahmed
// ////////////////////// Classes
// // class Person {
// //   constructor(name, age) {
// //     this.name = name;
// //     this.age = age;
// //   }

// //   sayHi() {
// //     console.log(`Hello ${this.name}`);
// //   }
// // }

// // const p = new Person("Omar", 25);
// // p.sayHi();
// /////////////////////// Inheritance /////////
// class Person {
//   constructor(name) {
//     this.name = name;
//   }

//   sayHi() {
//     console.log("Hi " + this.name);
//   }
// }

// class Student extends Person {
//   study() {
//     console.log(this.name + " is studying...");
//   }
// }

// const s = new Student("Ahmed");
// s.sayHi(); // from Person
// s.study(); // from Student

// ////////////////// Super Keyword ///////
// class Person {
//   constructor(name) {
//     this.name = name;
//   }
// }

// class Student extends Person {
//   constructor(name, grade) {
//     super(name);
//     this.grade = grade;
//   }
// }
////////////////////////////////////////   Constructor Pattern    /////////////////////////////////////////////////
function Car(model) {
  this.model = model;
}

Car.prototype.start = function () {
  console.log(`${this.model} started`);
};

const bmw = new Car("BMW");
bmw.start(); // BMW started
/////////////////////////////////        Borrow Method  /////////////////////////////////////////////////////////
const tools = {
  print() {
    console.log(this.data);
  },
};

const item = { data: "Working fine" };

tools.print.call(item); // Working fine
