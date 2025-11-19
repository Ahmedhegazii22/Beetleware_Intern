function memoize(fn) {
  const cache = {};

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache[key] !== undefined) {
      console.log("from cache ---", args);
      return cache[key];
    }

    console.log("from new calculate ---", args);
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

function add10(x) {
  return x + 10;
}

const memoSum = memoize(add10);

console.log(memoSum(3)); // new
console.log(memoSum(4)); // new
console.log(memoSum(3)); // from cache
