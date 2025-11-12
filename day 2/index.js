// // if statement
// const age = 10;
// if (age >= 5) {
//   console.log(age);
// }
// ///////////////////////////////////////
// let century;
// const birthYear = 1995;
// if (birthYear <= 2000) {
//   century = 20;
// } else {
//   century = 21;
// }
// console.log(century);
// ///////////////////////////////////// Jonas exercise
// const massMark = 78;
// const heightMark = 1.69;
// const massJohn = 92;
// const heightJohn = 1.95;

// const BMIMark = massMark / (heightMark * heightMark);
// const BMIJohn = massJohn / (heightJohn * heightJohn);
// console.log(BMIMark, BMIJohn);

// if (BMIMark > BMIJohn) {
//   console.log(`Mark's BMI is higher than John's!`);

//   console.log(`Mark's BMI (${BMIMark}) higher than John's (${BMIJohn})!`);
// } else {
//   console.log(`John's BMI is higher than Mark's!`);

//   console.log(`Mark's BMI (${BMIJohn}) higher than John's (${BMIMark})!`);
// }
/////////////////////////////// Switch ////////////////////////
// const day = "day3";
// switch (day) {
//   case "day1":
//     console.log("Values, Types, Variables");
//     break;
//   case "day2":
//     console.log("Control Flow + Arrays & Objects");
//     break;
//   case "day3":
//     console.log("Functions, Scope & Closures");
//     break;

//   default:
//     console.log("we are finished");
//     break;
// }
////////////////////////// ternary operator " Jonas Exercise "//////////
// const bill = 275;
// const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
// console.log(
//   `The bill was ${bill}, the tip was ${tip}, and the total value ${bill + tip}`
// );
//////////////////////////////// Loops ////////////////
// for
// for (let i = 0; i <= 10; i++) {
//   console.log(`Hi from ${i}`);
// }
// while
// let i = 1;
// while (i <= 10) {
//   console.log(`Hi from ${i}`);
//   i++;
// }
// for of "loop on array"
// const arr = [1, 2, 3];
// for (const item of arr) {
//   console.log(item);
// }
// for in
// const user = { name: "ahmed", age: 20 };
// for (const key in user) {
//   console.log(key, user[key]);
// }
