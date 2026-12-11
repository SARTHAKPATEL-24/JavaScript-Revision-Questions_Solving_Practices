/* 10. includes() :- It takes a substring argument and it checks if substring argument exists in the string. includes() returns a boolean.
 If a substring exist in a string, it returns true, otherwise it returns false. */
let strings = '30 Days Of JavaScript'
console.log(strings.includes('Days'))     // true
console.log(strings.includes('days'))     // false - it is case sensitive!
console.log(strings.includes('Script'))   // true
console.log(strings.includes('script'))   // false
console.log(strings.includes('java'))     // false
console.log(strings.includes('Java'))     // true

let fav_Country = 'New Zeland'
console.log(fav_Country.includes('new'))     // false
console.log(fav_Country.includes('New'))     // true
console.log(fav_Country.includes('land'))    // true
console.log(fav_Country.includes('Land'))    // false