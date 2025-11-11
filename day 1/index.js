// types:
// 1 / object
// 2 / Primitive (string / number /boolean / undefined / null / bigInt /symbol)

// Coercion implicit (js do it)
console.log(5 + "1");
("51");
console.log(5 - "1");
4;

console.log(true + 1);
2;
console.log(false + 1);
1;
// Coercion explicit (code do it)
console.log(Number("20"));
20;
console.log(String(20));
("20");
console.log(Boolean("20"));
true;
