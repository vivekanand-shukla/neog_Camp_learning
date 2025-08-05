const createPerson = (firstName, lastName) =>(  { firstName: firstName, lastName: lastName})



console.log(createPerson("Vivek", "Kumar"));
const getStringDetails = (str) => (  { length: str.length,upperCase: str.toUpperCase() }
);

console.log(getStringDetails("hello"));

const Person = (firstName, lastName, age, phoneNumber) => ( 
  {
    fullName: `${firstName} ${lastName}`,
    age: age,
    phoneNumber: phoneNumber
  }
);

console.log(Person("Vivek", "Kumar", 25, "98666666666"));
const word = (word1, word2) => ( 
  {
    concatenation: word1 + word2,
    characterCount: (word1 + word2).length
  }
);

console.log(word("hello", "world"));
const radius = (rad) =>({cercumfence : 2 * Math.PI * rad, area : Math.PI * rad * rad})
console.log(radius(5))

const calculateDifAndQuot = (num1, num2) => ( 
   {
    difference: num1 - num2,
    quotient: num1 / num2
  }
);

console.log(calculateDifAndQuot(10, 2));

const getWordCount = (sentence) => ( 
   {
    wordCount: sentence.split(" ").length
  }
);

console.log(getWordCount("JavaScript is fun"));
const getSquareAndCube = (num) => (
  {
    square: num * num,
    cube: num * num * num
  }
);

console.log(getSquareAndCube(4));

const checkNumber = (num) => (
  {
    isPositive: num > 0,
    isNegative: num < 0
  }
);

console.log(checkNumber(-7)); 
console.log(checkNumber(5));  




  



