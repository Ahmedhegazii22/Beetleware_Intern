"use strict";
// 1) Type inference
let count = 0; // inferred as number
// 2) Strict mode constraint example
function add(a, b) {
    return a + b;
}
// 3) Union types
function formatId(id) {
    return `ID: ${id}`;
}
const w = { name: "Ahmed", id: 12 };
// 5) Literal types
let statusCode = "success";
// 6) Narrowing (typeof)
function printValue(val) {
    if (typeof val === "string") {
        console.log(val.toUpperCase());
    }
    else {
        console.log(val.toFixed(2));
    }
}
function describeVehicle(v) {
    if ("wheels" in v) {
        console.log(`Car with ${v.wheels} wheels`);
    }
    else {
        console.log(`Boat with sail: ${v.sail}`);
    }
}
// 8) instance of
class User {
    constructor(username) {
        this.username = username;
    }
}
function checkUser(x) {
    if (x instanceof User)
        console.log("User instance");
}
// 9) Enums vs Unions
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["USER"] = 1] = "USER";
    Role[Role["GUEST"] = 2] = "GUEST";
})(Role || (Role = {}));
let r = Role.ADMIN;
let roleUnion = "admin";
// 10) Final Utility Exercise
function safeDivide(a, b) {
    return b === 0 ? "div-by-zero" : a / b;
}
