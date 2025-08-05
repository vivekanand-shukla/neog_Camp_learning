const rectangleArea = (l = 5, w = 3) => l * w;

console.log(rectangleArea());
console.log(rectangleArea(4));

const concatenateStrings = (str1 = "Hello", str2 = " neoG") => str1 + str2;

console.log(concatenateStrings("Hello", "World"));
console.log(concatenateStrings("Hello"));

const cylinderVolume = (radius = 2, height = 4) => Math.PI * radius * radius * height;

console.log(cylinderVolume(3));
console.log(cylinderVolume(3, 5));

const shoppingCartTotal = (price = 0, quantity = 1) => price * quantity;

console.log(shoppingCartTotal(10));
console.log(shoppingCartTotal(15, 3));
console.log(shoppingCartTotal());

const generateUserProfile = (username = "Guest", age = 25, country = "Unknown") => 
  `Username: ${username}, Age: ${age}, Country: ${country}`;

console.log(generateUserProfile());
console.log(generateUserProfile("Alice", 30, "USA"));

const sum = (a, b = 5) => a + b;

console.log(sum(2, 4));
console.log(sum(3));

const calculatePower = (b = 1, ex = 1) => b ** ex;

console.log(calculatePower(2, 3));
console.log(calculatePower(5));

const triangleArea = (base = 4, height = 4) => 0.5 * base * height;

console.log(triangleArea(5));
console.log(triangleArea(3, 6));

const joinStrings = (str1 = "Good", str2 = "") => str1 + str2;

console.log(joinStrings("Good"));
