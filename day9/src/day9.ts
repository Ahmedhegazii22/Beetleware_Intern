// interfaces vs type alias
interface User {
  id: number;
  name: string;
}

type UserAlias = {
  id: number;
  name: string;
};

// function types
type Add = (a: number, b: number) => number;
const add: Add = (a, b) => a + b;

// optional and readonly
interface Product {
  readonly id: number;
  title: string;
  description?: string;
}

const p: Product = {
  id: 1,
  title: "Laptop",
};

// generics basic example
function wrap<T>(value: T): T[] {
  return [value];
}
const wrapped = wrap("hello");

// generic interface List<T>
interface List<T> {
  items: T[];
  add(item: T): void;
}

const numberList: List<number> = {
  items: [],
  add(item) {
    this.items.push(item);
  },
};

// structural typing example
interface Cat {
  sound: string;
}

let obj = { sound: "meow", age: 3 };
let cat: Cat = obj;

// Partial utility
interface Post {
  title: string;
  body: string;
}

const partialPost: Partial<Post> = {
  title: "Hi",
};

// Pick utility
type PostPreview = Pick<Post, "title">;
const preview: PostPreview = { title: "Hello" };

// Record utility
type UserRoles = Record<string, "admin" | "user" | "guest">;

const roles: UserRoles = {
  ahmed: "admin",
  sama: "user",
};
