// 1. Template Literals + Expressions
// a)
console.log(`5 + 7 = ${5 + 7}`);

// b)
const multiline = `Line one
Line two
Line three`;
console.log(multiline);

// c)
const firstName = "John";
const lastName = "Doe";
console.log(`${firstName} ${lastName}`);

// 2. Arrow Functions & this
// a)
const square = n => n * n;

// b)
// It logs `undefined` because arrow functions do not have their own `this`; they inherit from the parent scope.

const obj = {
  value: 50,
  test: () => console.log(this.value)
};
obj.test(); // undefined

// c)
const obj2 = {
  value: 50,
  test: function() { console.log(this.value); }
};
obj2.test(); // 50

// 3. Rest, Spread & Copying Objects
// a)
const product = { name: "Pen", price: 10 };
const copy = { ...product };

// b)
const a = { x: 1 };
const b = { y: 2 };
const merged = { ...a, ...b };

// c)
function maxValue(...nums) {
  return Math.max(...nums);
}

// 4. Destructuring & Optional Chaining
// a)
const arr = [10, 20, 30];
const [a1, b1] = arr;

// b)
const laptop = { brand: "Dell", ram: "8GB" };
const { brand } = laptop;

// c)
const info = {};
console.log(info?.address?.city); // undefined

// 5. Scoping (let/var/const)
// a)
// Prints 3
for (var i = 0; i < 3; i++) {}
console.log(i);

// b)
// Error: j is not defined (prints nothing)
for (let j = 0; j < 3; j++) {}
//console.log(j); // Uncommenting this line throws ReferenceError

// c)
// `const` is used for values that should not be reassigned so you can't accidentally change them later.

// 6. Ternary Operator – Practice
// a)
let speed = kmph > 60 ? "Fast" : "Normal";

// b)
console.log(age >= 18 ? "Adult" : "Minor");

// c)
console.log(
  num > 0
    ? "Positive"
    : num === 0
    ? "Zero"
    : "Negative"
);

// 7. Spread, Rest & Arrays
// a)
const nums = [1, 2, 3];
const newNums = [...nums, 4, 5];

// b)
const arrA = ["x", "y"];
const arrB = ["z"];
const combined = [...arrA, ...arrB];

// c)
function printNames(...names) {
  return names;
}
console.log(printNames("A", "B", "C"));

// 8. Object Destructuring & Shorthand
// a)
const user = { id: 101, status: "active" };
const { id, status } = user;

// b)
const id2 = 101;
const role = "admin";
const user2 = { id2, role };

// c)
const name = "Alice";
const profile = {
  name,
  greet() {
    return `Hello, ${this.name}!`;
  }
};

// 9. Template Literals (More Practice)
// a)
console.log(`Today's date: ${new Date().toDateString()}`);

// b)
const NAME = "Sam";
const SCORE = 87;
console.log(`Hello ${NAME}, your score is ${SCORE}/100`);

// 10. Arrow Function Shorthands
// a)
const add = (x, y) => x + y;

// b)
const isAdult = age => age >= 18;

// c)
const double = n => n * 2;

// 11. Spread Operator (Arrays & Objects)
// a)
const original = [1, 2, 3];
const clone = [...original];

// b)
const arrC = [1, 2, 3];
const newArr = [100, ...arrC];

// c)
const objA = { x: 1, y: 2 };
const objB = { y: 5, z: 10 };
const mergedObj = { ...objA, ...objB }; // y=5 overrides y=2

// 12. Optional Chaining (More Practice)
// a)
const user3 = { name: "Alex", address: { city: "Bangalore" } };
console.log(user3?.address?.city); // Bangalore

// b)
console.log(user3?.job?.title); // undefined

// c)
// Example: Prevents error if job does not exist
const employee = { name: "Bob" };
// No error, prints undefined instead of crashing
console.log(employee?.job?.title);
