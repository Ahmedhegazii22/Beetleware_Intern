//////////// Sum Array //////////
const sumArray = (arr) => {
  return arr.reduce((acc, num) => acc + num, 0);
};
console.log(sumArray([1, 2, 3, 4, 56, 6]));

////////////// merge two objects ////////
const obj1 = { name: "Ahmed", city: "Cairo" };
const obj2 = { age: 22, city: "Alex" };
const mergerObjects = (obj1, obj2) => {
  return { ...obj1, ...obj2 };
};
console.log(mergerObjects(obj1, obj2));

/// avr of array ////
export const getAverage = (arr) => {
  if (arr.length === 0) return 0;
  const sum = arr.reduce((acc, num) => acc + num, 0);
  return sum / arr.length;
};
console.log(getAverage([10, 20, 30])); // 20

/////////////find max and min of arr /////////
const findMax = (arr) => Math.max(...arr);
const findMin = (arr) => Math.min(...arr);
console.log(findMax([1, 5, 9])); // 9
console.log(findMin([1, 5, 9])); // 1

////////// unique values of arr /////
const uniqueValues = (arr) => [...new Set(arr)];
console.log(uniqueValues([1, 2, 2, 3, 4, 4]));
////////////////////////// deep copy
const deepClone = (obj) => structuredClone(obj);
