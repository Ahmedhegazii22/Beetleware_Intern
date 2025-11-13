// declaration();  declaration
// exp();  Error
// arrow();  Error
function declaration() {
  console.log("declaration");
}
const exp = function () {
  console.log("exp");
};
const arrow = () => {
  console.log("arrow");
};

/////////////////////////////////////////// this
const person = {
  name: "Ahmed",

  normalFunc: function () {
    console.log(this.name);
  },

  arrowFunc: () => {
    console.log(this.name);
  },
};

person.normalFunc(); // Ahmed
person.arrowFunc(); // undefined
//////////////////////////////////// Scope ///////////////////
let globalVar = "Global";

function testScope() {
  let functionVar = "Function";

  if (true) {
    let blockVar = "Block";
    console.log(globalVar); //  available
    console.log(functionVar); //  available
    console.log(blockVar); //  available
  }

  // console.log(blockVar);  Error
}

testScope();

// console.log(functionVar);  Error
// console.log(blockVar);  Error
//////////////////////////////////////////// closure
const greet = (greeting) => {
  return (name) => {
    console.log(`${greeting} ${name}`);
  };
};
greet("hi")("ahmed");

//////////////////////////////
function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counter = createCounter();

counter(); // 1
counter(); // 2
counter(); // 3

//////////////////////
function makeDiscount(discount) {
  return function (price) {
    return price - price * discount;
  };
}

const tenPercentOff = makeDiscount(0.1);
console.log(tenPercentOff(200)); // 180

const twentyPercentOff = makeDiscount(0.2);
console.log(twentyPercentOff(200)); // 160
///////////////////////////////////////////////
// once => function exected only once

const once = function (fn) {
  let isCalled = false;
  let result;

  return function (...arg) {
    if (!isCalled) {
      result = fn(...arg);
      isCalled = true;
    }
    return result;
  };
};
const start = once(() => console.log("started"));

start(); //  "started"
start(); // nothing
////////////////////////////////////////////////////////////////////////////////
// memorize => function to remember old vaues without calculate again
function memoize(fn) {
  const cache = {}; // old values

  return function (...args) {
    const key = JSON.stringify(args); // use argument
    if (cache[key]) {
      console.log(" From cache");
      return cache[key];
    }

    const result = fn(...args);
    cache[key] = result;
    console.log(" new result");
    return result;
  };
}

const slowAdd = (a, b) => {
  console.log(" Calculating...");
  return a + b;
};

const fastAdd = memoize(slowAdd);

fastAdd(2, 3); //new result
fastAdd(2, 3); //  From cache
//////////////////////////////
// generate ID

function generateId() {
  let id = 0;
  return function () {
    id++;
    return `id_${id}`;
  };
}
const id = generateId();
console.log(id());
console.log(id());
console.log(id());
