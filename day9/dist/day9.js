"use strict";
const add = (a, b) => a + b;
const p = {
    id: 1,
    title: "Laptop",
};
// generics basic example
function wrap(value) {
    return [value];
}
const wrapped = wrap("hello");
const numberList = {
    items: [],
    add(item) {
        this.items.push(item);
    },
};
let obj = { sound: "meow", age: 3 };
let cat = obj;
const partialPost = {
    title: "Hi",
};
const preview = { title: "Hello" };
const roles = {
    ahmed: "admin",
    sama: "user",
};
