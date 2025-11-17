// console.log("A");

// setTimeout(() => console.log("B"), 0);

// Promise.resolve().then(() => console.log("C"));

// console.log("D");
/// A   D   C   B
///////////////////////////////////// microtasks always first
// setTimeout(() => console.log("timeout"), 0);

// Promise.resolve()
//   .then(() => console.log("promise 1"))
//   .then(() => console.log("promise 2"));
//promise 1  promise 2   timeout
////////////////////////////////////// Mixed
setTimeout(() => {
  console.log("A");
  Promise.resolve().then(() => console.log("B"));
}, 0);

Promise.resolve().then(() => console.log("C"));
////////////// C   A    B
