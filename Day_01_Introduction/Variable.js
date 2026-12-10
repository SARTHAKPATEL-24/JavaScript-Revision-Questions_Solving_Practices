// console.log >>> This is a built-in JavaScript method used to print messages, variables, and data to a developer console.
console.log("JavaScript Revision & Practice")

// Variables
// Variables = Data Container
// In JS there are 3 keywords (var, let, and const) used to declare variables.

/*
1>> var :- Old and Risky
    • Scoped to function, not blocks.
    • Can e redeclared and reassigned
    • Hoisted to the top with undefined value
*/

var Name = "Sarthak" // Output :- Sarthak
var Name = "Patel" // redeclare
Name = "Heyy"  //reassign
console.log(Name) //Heyy


// Function scope (Not Block Scope) --- Var ignorea block scope- which leads to bugs(error).
{
    var score = 100;
}
console.log(score) //100


/*
2>> let :- Modern and Safe
    • Scoped to Blocks{}
    • Can be reassigned but not redeclared
    • Hoisted but stays in the Temporal Dead Zone(TDZ).
*/

let age = 20;
console.log(age) // 20
age = 23;
console.log(age) // 23 -- reassign
//let age = 40 -- Error❌

// Block Scope
{ 
    let count = 5;
    console.log(count); // 5
}
console.log(count) // ReferenceError


/* 
3>> const :- Constant Values
    • Scoped to Blocks
    • Can't be reassigned or redeclared
    • value must be assigned at declaration
    • TDZ applies here too
*/ 
const pi = 3.14;
console.log(pi);
pi = 3.14159; // ❌Error
// const pi; // SyntaxError: Missing initializer in const declaration

// Block Scope
{
  const secretCode = "12345";
  console.log(secretCode); // ✅ Output: "12345" (works inside the block)
}
console.log(secretCode);   // ❌ ReferenceError: secretCode is not defined

const User_status = "Offline";
{
  const User_status = "Online"; // Valid: this is a separate variable in a new block
  console.log(User_status);     // ✅ Output: "Online"
}
console.log(User_status);       // ✅ Output: "Offline" (outer variable is untouched)


// Hoisting --- var - hoisting means that before JavaScript runs your code, it invisibly lifts all var variable declarations to the top of their scope and gives them a default value of undefined.

console.log(food); // Output: undefined
var food = "Pizza";
console.log(food); // Output: "Pizza"

var food;          // 1. Declaration is lifted to the top (defaults to undefined)
console.log(food); // 2. Prints: undefined
food = "Pizza";    // 3. Value is assigned here, on the original line
console.log(food); // 4. Prints: "Pizza"

console.log(score); // ReferenceError: Cannot access 'score' before initialization
let score = 100;

let city = "Ahmedabad";
{
  console.log(city); // ReferenceError: Cannot access 'city' before initialization
  let city = "Surat";
}


/* Temporal Dead Zone (TDZ) :- The Temporal Dead Zone (TDZ) is the time between
   when a let or const variable enters its scope (the start of the code block) and 
   the exact line where it is actually declared. */
/* If you try to use the variable during this "dead zone," JavaScript will throw a ReferenceError. */ 

// Let in the TDZ
// --- TDZ for 'score' starts here ---
console.log(score); // ❌ ReferenceError: Cannot access 'score' before initialization

let score = 100;    // --- TDZ for 'score' ends here ---
console.log(score); // ✅ 100

// Const in the TDZ
{
  // --- TDZ for 'taxRate' starts here ---
  const total = 50 * taxRate; // ❌ ReferenceError: Cannot access 'taxRate' before initialization
  
  const taxRate = 0.18;       // --- TDZ for 'taxRate' ends here ---
  console.log(total);
}
