// Array function that taks string and return objects
const createStringObj = str=> ({text : str})
console.log(createStringObj("Hello"))
//Arrow function that takes two numer and return and object sum and product
const  calculateSumAndProduct = (a, b)=> ({sum : a + b, product : a * b})
console.log(calculateSumAndProduct(10, 20))
//arrow function that takes name and age as arguments and return that in boj
const createPerson = (name ,age)=> ({name: name, age: age})
console.log(createPerson("Alice", 25))