const users = [
  { name: "Ahmed", age: 22, isActive: true },
  { name: "Omar", age: 28, isActive: false },
  { name: "Sara", age: 19, isActive: true },
  { name: "Laila", age: 25, isActive: true },
];
/////////////////////// map //////
const mappedUsers = users.map((per) => per.name);
console.log(mappedUsers);
/////////////////////// filter //////

const filterByActive = users.filter((per) => per.isActive);
console.log(filterByActive);

//////////////////////////forEach /////////////////
users.forEach((per) => console.log(`${per.name} is ${per.age}`));

//////////////////////////////// reduce //////////////
const sumAge = users.reduce((acc, { age }) => {
  // destruct age from object
  return acc + age;
}, 0);
console.log(sumAge);
///////////////////////shallow copy vs deep copy //////////
const user = {
  name: "Ahmed",
  address: { city: "Cairo" },
};

const shallow = { ...user };

const deep = structuredClone(user);

user.address.city = "Alex";

console.log(shallow.address.city); //"Alex" Changed which is wrong
console.log(deep.address.city); // "cairo" Doesn't chang
