//////////////////////////counter

function createCounter(start = 0) {
  let count = start;
  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    },
    reset() {
      count = start;
      return count;
    },
    getValue() {
      return count;
    },
  };
}
const counter = createCounter();
console.log(counter.getValue());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.getValue());
console.log(counter.reset());
//////////////////////////////////once
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn(...args);
      return result;
    }
    return result;
  };
}
//////////////////////////////////////
function memoize(fn) {
  const cache = {};

  return function (...args) {
    const key = JSON.stringify(args);
    if (cache[key]) return cache[key];
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}
///////////////////////////////////////
