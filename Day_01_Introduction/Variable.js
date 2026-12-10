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



// Hoisting --- var - hoisting means that before JavaScript runs your code, it invisibly lifts all var variable declarations to the top of their scope and gives them a default value of undefined.

// console.log(food); // Output: undefined
// var food = "Pizza";
// console.log(food); // Output: "Pizza"

// var food;          // 1. Declaration is lifted to the top (defaults to undefined)
// console.log(food); // 2. Prints: undefined
// food = "Pizza";    // 3. Value is assigned here, on the original line
// console.log(food); // 4. Prints: "Pizza"

