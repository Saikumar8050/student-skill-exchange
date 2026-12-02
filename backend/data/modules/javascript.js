module.exports = {
  title: 'JavaScript Fundamentals',
  skill: 'JavaScript',
  estimatedHours: 15,
  description: 'Learn the core of the language: variables, functions, arrays, objects, the DOM, ES6 features and asynchronous code with promises and async/await.',
  objectives: [
    'Declare variables and understand data types and scope',
    'Write functions, including arrow functions and closures',
    'Transform data with array methods and objects',
    'Handle events and update the DOM',
    'Use promises, async/await and fetch'
  ],
  practiceTask: 'Build a console-based Student Management program: store students in an array of objects, then add, search, update, delete and list them, and print the average mark using array methods.',
  referenceUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  content: [
    {
      heading: 'Where JavaScript fits',
      body: `JavaScript is the programming language of the web. It runs in every browser and, through Node.js, on servers too. In a page it is loaded with a script element; the defer attribute makes the script run after the HTML has been parsed.

The language is dynamically typed, which means a variable can hold any type of value and the type is checked while the program runs, not before. console.log() prints values to the developer console and is your main debugging tool at the start.`,
      code: `<script src="app.js" defer></script>

// app.js
console.log("Hello from JavaScript");`
    },
    {
      heading: 'Variables and data types',
      body: `Declare variables with let (can be reassigned) or const (cannot be reassigned). Avoid var: it is function-scoped, gets hoisted and causes surprising bugs. Prefer const by default and use let only when the value must change. Note that const protects the variable from reassignment, not the contents of an object or array from being modified.

The primitive types are string, number, boolean, null, undefined, bigint and symbol. Everything else, including arrays and functions, is an object. undefined means a variable has been declared but has no value; null is an intentional empty value. typeof tells you the type of a value. All numbers are floating point, which is why 0.1 + 0.2 is not exactly 0.3.`,
      code: `const course = "JavaScript";
let hours = 15;
hours = hours + 5;

console.log(typeof course);   // "string"
console.log(typeof hours);    // "number"
console.log(typeof null);     // "object" (a long-standing quirk)
console.log(0.1 + 0.2);       // 0.30000000000000004`
    },
    {
      heading: 'Operators, equality and truthiness',
      body: `Use === (strict equality) instead of ==. The loose == operator converts types before comparing, so "5" == 5 is true, while "5" === 5 is false. The same applies to !== versus !=.

In conditions, every value is either truthy or falsy. The falsy values are false, 0, "" (empty string), null, undefined and NaN. Everything else is truthy, including "0" and empty arrays.

Logical operators are && (and), || (or) and ! (not). The nullish coalescing operator ?? returns the right side only when the left is null or undefined, and optional chaining ?. safely reads a property that might not exist. Control flow uses if / else, switch, the ternary condition ? a : b, and loops: for, while and for...of.`,
      code: `const user = { profile: null };

console.log("5" == 5);          // true
console.log("5" === 5);         // false
console.log(user.profile?.name); // undefined, no error
console.log(0 || "default");    // "default"
console.log(0 ?? "default");    // 0

for (const n of [1, 2, 3]) {
  console.log(n * 2);
}`
    },
    {
      heading: 'Functions and scope',
      body: `A function groups reusable code. It can be written as a declaration, as an expression stored in a variable, or as an arrow function. A function without a return statement returns undefined. Parameters can have default values, and rest parameters (...args) collect extra arguments into an array.

Scope decides where a variable can be used: global scope, function scope, and block scope (the curly braces of an if or for) for let and const. A closure is a function that remembers the variables from the place where it was created, even after that outer function has finished. Closures are used for counters, private data and callbacks.

Functions are first-class values: they can be stored in variables, passed to other functions (callbacks) and returned from functions.`,
      code: `function add(a, b = 0) { return a + b; }
const multiply = (a, b) => a * b;

function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
console.log(next(), next(), next()); // 1 2 3`
    },
    {
      heading: 'Arrays and objects',
      body: `Arrays store ordered lists. push and pop work at the end, unshift and shift at the start. includes and indexOf search, slice copies a section without changing the original, and splice changes the array in place.

The most important array methods take a function: map transforms every item into a new array, filter keeps items that pass a test, reduce combines all items into a single value, find returns the first match, and some and every test conditions. forEach loops without returning anything.

Objects store key-value pairs. Read properties with dot notation (user.name) or brackets (user["name"]). Object.keys, Object.values and Object.entries list the contents. Destructuring pulls values out and the spread operator (...) copies or merges arrays and objects. JSON.stringify turns an object into text and JSON.parse turns it back. Objects are copied by reference, so assigning one object to another variable does not duplicate it.`,
      code: `const marks = [45, 78, 90, 62];

const passed = marks.filter(m => m >= 50);
const doubled = marks.map(m => m * 2);
const total = marks.reduce((sum, m) => sum + m, 0);

const student = { name: "Asha", city: "Bidar" };
const { name, city } = student;
const updated = { ...student, city: "Hyderabad" };`
    },
    {
      heading: 'The DOM and events',
      body: `The DOM is the live tree of the page that JavaScript can read and change. Select elements with document.querySelector (first match) or querySelectorAll (all matches). Change them with textContent, classList.add / remove / toggle, and setAttribute. Create new elements with document.createElement and insert them with appendChild or append.

Events let the page react to the user. addEventListener attaches a handler to an event such as click, input or submit. The handler receives an event object; event.preventDefault() stops the default behaviour, for example a form reloading the page. Events bubble up from the element to its parents, so one listener on a parent can handle clicks on many children (event delegation).`,
      code: `const button = document.querySelector("#add");
const list = document.querySelector("#tasks");

button.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "New task";
  list.appendChild(li);
});`
    },
    {
      heading: 'Modern ES6+ features',
      body: `Template literals use backticks and let you embed expressions with a dollar sign and braces. Destructuring unpacks arrays and objects into variables. Default parameters, the spread and rest operators, optional chaining and arrow functions all come from ES6 and later.

ES modules split code across files. A file exports values with export and another file brings them in with import. In the browser, load a module with script type="module". Classes provide a cleaner syntax for creating objects with constructors and methods, built on JavaScript's prototype system.`,
      code: `const name = "Ravi";
const msg = \`Hello \${name}, you have \${3 + 2} messages\`;

// math.js
export const square = n => n * n;

// app.js
import { square } from "./math.js";
console.log(square(4)); // 16`
    },
    {
      heading: 'Asynchronous JavaScript',
      body: `JavaScript runs on a single thread. To avoid freezing the page while waiting for a network request or a timer, it uses the event loop: slow work is started, the program carries on, and a callback runs when the result is ready.

Callbacks that nest inside each other quickly become hard to read. A Promise represents a value that will be available later and is in one of three states: pending, fulfilled or rejected. You consume it with then, catch and finally. async/await is syntax that makes promise code look like normal top-to-bottom code: an async function always returns a promise, and await pauses inside it until the promise settles. Use try/catch to handle errors.

fetch sends HTTP requests and returns a promise for the response; call response.json() (also a promise) to read the body. Promise.all runs several promises in parallel and waits for all of them. A common mistake is forgetting await, which gives you a pending promise instead of the data.`,
      code: `async function loadStudents() {
  try {
    const res = await fetch("/api/students");
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err.message);
  }
}

const [a, b] = await Promise.all([fetch("/a"), fetch("/b")]);`
    }
  ],
  quiz: [
    { question: 'Which declaration should you use for a value that will never be reassigned?', options: ['var', 'let', 'const', 'static'], correctIndex: 2 },
    { question: 'What is the result of typeof 42?', options: ['"integer"', '"float"', '"numeric"', '"number"'], correctIndex: 3 },
    { question: 'What does "5" === 5 return?', options: ['true', 'undefined', 'false', 'It throws an error'], correctIndex: 2 },
    { question: 'Which of these values is falsy?', options: ['0', '"0"', '[]', '{}'], correctIndex: 0 },
    { question: 'What does 0 ?? "default" return?', options: ['"default"', '0', 'undefined', 'null'], correctIndex: 1 },
    { question: 'What is a closure?', options: ['A function that remembers variables from the scope where it was created', 'A loop that never ends', 'A way to close a browser tab', 'A function with no parameters'], correctIndex: 0 },
    { question: 'Which array method returns a new array containing only the items that pass a test?', options: ['map', 'reduce', 'forEach', 'filter'], correctIndex: 3 },
    { question: 'What does [1, 2, 3].reduce((sum, n) => sum + n, 0) return?', options: ['[1, 2, 3]', '6', '0', '3'], correctIndex: 1 },
    { question: 'How do you copy a student object and change only the city, without modifying the original?', options: ['const copy = { ...student, city: "X" };', 'const copy = student; copy.city = "X";', 'const copy = student.city("X");', 'const copy = new student("X");'], correctIndex: 0 },
    { question: 'What does event.preventDefault() do inside a form submit handler?', options: ['Deletes the form', 'Stops the browser from reloading the page', 'Stops the event from bubbling to the parent', 'Validates all fields automatically'], correctIndex: 1 },
    { question: 'Which keyword inside an async function pauses execution until a promise settles?', options: ['yield', 'defer', 'await', 'pause'], correctIndex: 2 },
    { question: 'What is the most likely problem if const data = fetch("/api/x").json() fails?', options: ['fetch cannot be used with JSON', 'The URL must start with https', 'json() only works on arrays', 'fetch returns a promise, so you must await it before calling json()'], correctIndex: 3 }
  ],
  passMarkPercent: 60
};
