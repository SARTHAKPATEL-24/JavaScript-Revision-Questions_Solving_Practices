// 18. endsWith :- it takes a substring as an argument and it checks if the string ends with that specified substring. It returns a boolean(true or false).
// string.endsWith(substring)
let string = 'Love is the most powerful feeling in the world'

console.log(string.endsWith('world'))         // true
console.log(string.endsWith('love'))          // false
console.log(string.endsWith('in the world')) // true

let country = 'Iceland'

console.log(country.endsWith('land'))         // true
console.log(country.endsWith('ice'))          // false
console.log(country.endsWith('Ice'))          //  false