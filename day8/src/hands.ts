// 1) Type inference
let count = 0; // inferred as number

// 2) Strict mode constraint example
function add(a: number, b: number) {
  return a + b;
}

// 3) Union types
function formatId(id: number | string) {
  return `ID: ${id}`;
}

// 4) Intersection types
interface Person {
  name: string;
}

interface Employee {
  id: number;
}

type WorkerInfo = Person & Employee;
const w: WorkerInfo = { name: "Ahmed", id: 12 };

// 5) Literal types
let statusCode: "success" | "error" = "success";

// 6) Narrowing (typeof)
function printValue(val: number | string) {
  if (typeof val === "string") {
    console.log(val.toUpperCase());
  } else {
    console.log(val.toFixed(2));
  }
}
printValue(2.5522);
// 7) Narrowing (in)
interface Car {
  model: string;
  wheels: number;
}
interface Boat {
  model: string;
  sail: boolean;
}
function describeVehicle(v: Car | Boat) {
  if ("wheels" in v) {
    console.log(`Car with ${v.wheels} wheels`);
  } else {
    console.log(`Boat with sail: ${v.sail}`);
  }
}

// 8) instance of
class User {
  constructor(public username: string) {}
}

function checkUser(x: unknown) {
  if (x instanceof User) console.log("User instance");
}

// 9) Enums vs Unions
enum Role {
  ADMIN,
  USER,
  GUEST,
}

let r: Role = Role.ADMIN;
let roleUnion: "admin" | "user" | "guest" = "admin";

// 10) Final Utility Exercise
function safeDivide(a: number, b: number): number | "div-by-zero" {
  return b === 0 ? "div-by-zero" : a / b;
}
console.log(",,,,,,,,,,,,,,");
