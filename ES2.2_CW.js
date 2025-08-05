// Arrow function that generate rendon number between 1 to 100
const getGraterNumber = () =>Math.floor((Math.random()*10))
console.log(getGraterNumber())
//arrow function that return current Date
const getCurrentDate = () => new Date().toLocaleDateString();
console.log(getCurrentDate())
//arrow function that return greeting
const getGreeting = () => `Hello Welcome to neog Camp`;
console.log(getGreeting())
//arrow function with one parameter
//arrow function to get the square of a number
const getSquareValue  = (num) => num ** 2;
console.log(getSquareValue(2))
// arrow function to check num is postive or nagative 
const isPositive = num => num > 0 
console.log(isPositive(10))
console.log(isPositive(-5))
//arrow function to check num is Even
const isEven = num => num % 2 === 0 
console.log(isEven(10))
console.log(isEven(5))