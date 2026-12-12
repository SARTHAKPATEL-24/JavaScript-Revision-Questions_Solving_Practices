// 14. indexOf() :- Takes a substring and if the substring exists in a string it returns the first position of the substring if does not exist it returns -1
// string.indexOf(substring)
let string = 'I am learning JavaScript'

console.log(string.indexOf('a'))          // 2
console.log(string.indexOf('m'))       // 3
console.log(string.indexOf('am'))       // 2
console.log(string.indexOf('JavaScript')) // 14
console.log(string.indexOf('Script'))     //18
console.log(string.indexOf('script'))     // -1