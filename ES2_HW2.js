console.log("Program 1 : ");

const isOdd = num => num % 2 !== 0;
console.log("Is 5 odd?", isOdd(5));

console.log("\nProgram 2 : ");

const stringLength = str => str.length;
console.log("Length of :", stringLength("Hello"));

console.log("\nProgram 3 : ");
const upper = str => str.toUpperCase();
console.log("Capitalize 'hello':", upper("hello"));
console.log("\nProgram 4 : ");
// const Date = () => new Date().toLocaleDateString()
const date = () => new Date().toLocaleDateString();
console.log("Today's date:", date());
console.log("\nProgram 5 : ");
const time = () => new Date().getHours().toString()
console.log("Current time:", time());
console.log("\nProgram 6 : ");
const  Celsius = (fahrenheit) => (fahrenheit - 32) * 5 / 9;
console.log("Celsius:", Celsius(100));
console.log("\nProgram 7 : ");
const isEmptyString = str => str.length === 0
console.log(isEmptyString("Hello"))

console.log(isEmptyString(""))
console.log("\nProgram 8 : ");
const randomNumber = () => Math.floor(Math.random() * 30)
console.log("Random number:", randomNumber())
console.log("\nProgram 9 : ");
const root = () => Math.sqrt(randomNumber())
console.log("Square root:", root())
console.log("\nProgram 10 : ");
const toLower = str => str.toLowerCase()

console.log("to lower case:", toLower("WORLD"))