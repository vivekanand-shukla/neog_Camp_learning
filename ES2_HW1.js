console.log("Program 1 : ")
const areaOfRect = (length, breadth) => length * breadth;
console.log("Area of Rectangle:", areaOfRect(5, 10));
console.log("\nProgram 2 : ")
const isDivisible = (a, b) => a % b === 0;
console.log("Is 15 divisible?", isDivisible(15, 5));
console.log("\nProgram 3 : ")
const difference = (a, b) => a - b;
console.log("Difference between them:", difference(15, 5));
console.log("\nProgram 4 : ")
const concatenateStrings = (str1, str2, str3) => str1 + str2 + str3;
console.log(concatenateStrings("i ", "am ", "happy"));
console.log("\nProgram 5 : ")
function isBigger(a, b) {
  return a > b;
}
console.log("Is a bigger then b", isBigger(2, 3));
console.log("\nProgram 6 : ")
const printProduct = (a, b) => a * b;
console.log("Product of two num:", printProduct(2, 6));

console.log("\nProgram 7 : ")
const getGreeting = (greeting, name) => greeting + name;
console.log(getGreeting("Hello ", "John"));
