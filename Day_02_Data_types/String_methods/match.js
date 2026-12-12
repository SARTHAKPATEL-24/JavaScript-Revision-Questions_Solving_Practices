/* 20. match :- it takes a substring or regular expression pattern as an argument and it returns an array if there is match if not it returns null. 
Let us see how a regular expression pattern looks like. It starts with / sign and ends with / sign.*/
const text = "The rain in SPAIN stays mainly in the plain.";

// 1. First match only (returns details)
console.log(text.match(/ain/));
// Output: ['ain', index: 5, input: 'The rain...', groups: undefined]

// 2. All matches, case-insensitive (/gi flags)
console.log(text.match(/ain/gi));
// Output: ['ain', 'AIN', 'ain', 'ain']

// 3. No match
console.log(text.match(/xyz/));
// Output: null
