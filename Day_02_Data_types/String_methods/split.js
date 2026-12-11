// 8. split() :- The split method splits a string at a specified place.
let para = "I am Learning JavaScript";
console.log(para.split()) // [ 'I am Learning JavaScript' ]
console.log(para.split(' ')) // [ 'I', 'am', 'Learning', 'JavaScript' ]

let city = "Ahmedabad"
console.log(city.split('')) // ['A', 'h', 'm', 'e', 'd', 'a', 'b', 'a', 'd']

let countries = 'India, America, Canada, New zeland, Iceland'
console.log(countries.split(','))  // split to any array at comma -> [ 'India', ' America', ' Canada', ' New zeland', ' Iceland' ]
console.log(countries.split(', ')) // [ 'India', 'America', 'Canada', 'New zeland', 'Iceland' ]